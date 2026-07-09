<template>
  <DashboardChartWrapper :isLoading :error>
    <ChartFactorAnalysisTable :rows="chartData" />
  </DashboardChartWrapper>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { fetchFactorAnalysisGasProduction } from 'src/api/factorAnalysis/api';
import { FactorAnalysisGasProduction } from 'src/api/factorAnalysis/models';
import { useDashboardsChart } from 'src/components/dashboards/charts/useDashboardsChart';

defineProps<{
  investmentProjectId: number;
  content?: unknown;
}>();

const { isLoading, error, filters, fetchData } = useDashboardsChart();

const chartData = ref<FactorAnalysisGasProduction[]>([]);

async function fetchChartData() {
  const response = await fetchData(fetchFactorAnalysisGasProduction);

  chartData.value = response?.items ?? [];
}

watch(filters, fetchChartData, { immediate: true });
</script>

<style scoped lang="scss"></style>
