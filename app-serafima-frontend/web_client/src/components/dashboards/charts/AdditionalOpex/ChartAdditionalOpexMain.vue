<template>
  <DashboardChartWrapper :isLoading :error :info>
    <ChartAdditionalOpex :chartData />
  </DashboardChartWrapper>
</template>

<script setup lang="ts">
/* eslint-disable camelcase */

import { ref, watch } from 'vue';
import { fetchAdditionalOpex } from 'src/api/opex/api';
import { AdditionalOpex } from 'src/api/opex/models';
import { useDashboardsChart } from 'src/components/dashboards/charts/useDashboardsChart';

defineProps<{
  investmentProjectId: number;
  content?: unknown;
}>();

const { isLoading, error, filters, fetchData, info } = useDashboardsChart();

const chartData = ref<AdditionalOpex[]>([]);

async function fetchChartData() {
  const response = await fetchData(({ investment_project_id }) =>
    fetchAdditionalOpex(Number(investment_project_id)),
  );

  chartData.value = response?.items ?? [];
  info.value = response?.info ?? null;
}

watch(filters, fetchChartData, { immediate: true });
</script>

<style scoped lang="scss"></style>
