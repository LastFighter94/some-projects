<template>
  <DashboardChartWrapper :isLoading :error :monitoring :info>
    <ChartRelativeEbitda :chartData />
  </DashboardChartWrapper>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { fetchGpunExpenseRelativeNew } from 'src/api/gpun/api';
import { RelativeStructureNew } from 'src/api/gpun/models';
import { useDashboardsChart } from 'src/components/dashboards/charts/useDashboardsChart';
import { getMonitoring } from 'src/components/dashboards/common/gpunChartDataHandler';

defineProps<{
  investmentProjectId: number;
  content?: unknown;
}>();

const { isLoading, error, filters, fetchData, info } = useDashboardsChart();

const chartData = ref<RelativeStructureNew[]>([]);
const monitoring = computed(() => getMonitoring(chartData.value));

async function fetchChartData() {
  const response = await fetchData(fetchGpunExpenseRelativeNew);

  chartData.value = response?.data ?? [];
  info.value = response?.info ?? null;
}

watch(filters, fetchChartData, { immediate: true });
</script>

<style scoped lang="scss"></style>
