<template>
  <div class="overflow-auto" style="width: 100%; height: 400px">
    <ChartFactorAnalysisTwoTable :rows="tableData" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useMainStore } from 'stores/mainStore';
import { DashboardFilters } from 'components/dashboards/models';
import { getMonitoringIdByName } from 'components/dashboards/charts/useDashboardsChart';
import { fetchFactorAnalysis } from 'src/api/factorAnalysis/api';
import { FactorAnalysis } from 'src/api/factorAnalysis/models';

const mainStore = useMainStore();

const investProjectId = computed(() => mainStore.investmentProjectId);
const error = ref<null | unknown>(null);
const isLoading = ref<boolean>(false);

const tableData = ref<FactorAnalysis[]>([]);

const filters = computed(
  () =>
    ({
      monitoring: mainStore.filters.monitoring ?? [],
      period: mainStore.filters.period ?? {},
      investmentProjectId: mainStore.investmentProjectId,
    }) as DashboardFilters,
);

async function fetchData() {
  try {
    isLoading.value = true;

    const monitoringId = await getMonitoringIdByName(
      filters.value.monitoring[0],
    );

    const response = await fetchFactorAnalysis({
      investment_project_id: investProjectId.value,
      monitoring_version: monitoringId,
    });

    tableData.value = response.items;
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    isLoading.value = false;
  }
}

watch(filters, fetchData, { immediate: true });
watch(investProjectId, fetchData);
</script>

<style scoped lang="scss"></style>
