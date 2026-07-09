<template>
  <DashboardChartWrapper :isLoading :error :monitoring>
    <ChartNpv :chartData />
  </DashboardChartWrapper>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { fetchNpv } from 'src/api/npvFcf/api';
import { NpvFcfItem } from 'src/api/npvFcf/models';
import { useDashboardsChart } from 'src/components/dashboards/charts/useDashboardsChart';
import { getMonitoring } from 'src/components/dashboards/common/gpunChartDataHandler';

defineProps<{
  investmentProjectId: number;
  content?: unknown;
}>();

const { isLoading, error, filters, fetchData } = useDashboardsChart();

const chartData = ref<NpvFcfItem[]>([]);
const monitoring = computed(() => getMonitoring(chartData.value));

async function fetchChartData() {
  const response = await fetchData(fetchNpv);

  chartData.value = response?.data ?? [];
}

watch(filters, fetchChartData, { immediate: true });
</script>

<style scoped lang="scss"></style>
