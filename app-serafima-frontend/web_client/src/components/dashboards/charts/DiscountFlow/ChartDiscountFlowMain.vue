<template>
  <DashboardChartWrapper :isLoading :error :monitoring :info>
    <ChartDiscountFlow :chartData />
  </DashboardChartWrapper>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { fetchGpunDiscountFlowNew } from 'src/api/gpun/api';
import { DiscountFlowNew } from 'src/api/gpun/models';
import { useDashboardsChart } from 'src/components/dashboards/charts/useDashboardsChart';
import { getMonitoring } from 'src/components/dashboards/common/gpunChartDataHandler';

defineProps<{
  investmentProjectId: number;
  content?: unknown;
}>();

const { isLoading, error, filters, fetchData, info } = useDashboardsChart();

const chartData = ref<DiscountFlowNew[]>([]);
const monitoring = computed(() => getMonitoring(chartData.value));

async function fetchChartData() {
  const response = await fetchData(fetchGpunDiscountFlowNew);

  chartData.value = response?.data ?? [];
  info.value = response?.info ?? null;
}

watch(filters, fetchChartData, { immediate: true });
</script>

<style scoped lang="scss"></style>
