<template>
  <DashboardChartWrapper :isLoading :error :monitoring :info>
    <div class="bg-inverted border">
      <GridLoader v-if="isLoading" />
      <ErrorData v-if="!isLoading && error" :error="error" />

      <template v-if="!isLoading && !error">
        <FactForecastChart :labels :categories />
      </template>
    </div>
  </DashboardChartWrapper>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useMainStore } from 'stores/mainStore';
import { DashboardFilters } from 'components/dashboards/models';
import { fetchOpex } from 'src/api/opex/api';
import FactForecastChart from 'components/dashboards/charts/FactForecastChart/FactForecastChart.vue';
import { OpexItem } from 'src/api/opex/models';
import { ChartInfo } from 'src/api/dashboard/models';

// Не используются, гасят предупреждения
defineProps<{
  investmentProjectId: number;
  content?: unknown;
}>();

const monitoring = ref('');
const isLoading = ref(false);
const error = ref<null | unknown>(null);
const mainStore = useMainStore();
const projectId = computed(() => mainStore.investmentProjectId);
const info = ref<ChartInfo | null>(null);

const labels = ref<(string | number)[]>([]);
const categories: Record<string, Array<number | string>> = {};

const filters = computed(
  () =>
    ({
      monitoring: mainStore.filters.monitoring ?? [],
      period: mainStore.filters.period ?? {},
      investmentProjectId: mainStore.investmentProjectId,
    }) as DashboardFilters,
);

function interleaveArray(arr: (string | number)[]) {
  const half = arr.length / 2;
  const result = [];

  for (let i = 0; i < half; i++) {
    result.push(arr[i + half], arr[i]);
  }

  return result;
}

const chosenMonitoringsArr = ref<string[]>([]);
const currentPlan = ref<string>('');

async function fetchChartData() {
  if (!filters.value.period) return;
  if (filters.value.investmentProjectId < 0) return;

  isLoading.value = true;
  monitoring.value = '';

  try {
    let items: OpexItem[] = [];
    chosenMonitoringsArr.value = [];
    const promises = filters.value.monitoring.map(async (monitoringItem) => {
      if (monitoringItem.includes('СД')) {
        const requestSd = await fetchOpex(monitoringItem, projectId.value);
        info.value = requestSd.info ?? null;
        return requestSd.items;
      }

      if (monitoringItem.includes('М')) {
        const requestTm = await fetchOpex(monitoringItem, projectId.value);
        currentPlan.value = monitoringItem
          .replace('-', '')
          .replace('2024 ', '');
        info.value = requestTm.info ?? null;
        return requestTm.items;
      }

      return [];
    });

    filters.value.monitoring.forEach((monitoringItem) => {
      chosenMonitoringsArr.value.push(monitoringItem);
    });

    monitoring.value = chosenMonitoringsArr.value.join(', ');
    const results = await Promise.all(promises);
    items = results.flat();

    if (items) {
      items.forEach((i) => {
        categories[i.category] = [];
      });

      labels.value = [];

      items.forEach((i) => {
        if (!labels.value.includes(`${i.month} ${i.monitoring}`))
          labels.value.push(`${i.month} ${i.monitoring}`);

        if (!categories[i.category]) {
          categories[i.category] = [];
        }

        categories[i.category].push(i.value);
      });

      Object.keys(categories).forEach((i) => {
        categories[i] = interleaveArray(categories[i]);
      });

      labels.value = interleaveArray(labels.value);

      labels.value = [...labels.value].map((i) => {
        if (String(i).includes(currentPlan.value)) {
          return currentPlan.value;
        }
        return i;
      });
    }
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    isLoading.value = false;
  }
}

watch(filters, fetchChartData, { immediate: true });
watch(projectId, fetchChartData);
</script>

<style scoped lang="scss"></style>
