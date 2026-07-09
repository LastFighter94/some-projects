<template>
  <DashboardChartWrapper :isLoading :error>
    <template v-if="isShowTable">
      <TotalProductionBackBtn @click="isShowTable = false" />
      <div class="overflow-auto" style="width: 100%; height: 400px">
        <TotalProductionSubsoilTable
          :data="chartDataDetail"
          :date="dateForTable"
        />
      </div>
    </template>
    <ChartTotalProductionGroup
      v-else
      :chartData
      @showDetail="handleClickAlert"
    />
  </DashboardChartWrapper>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { useDashboardsChart } from 'src/components/dashboards/charts/useDashboardsChart';
import {
  useTotalProduction,
  ChartData,
  TotalProductionNewData,
} from 'src/components/dashboards/charts/TotalProductionGroup/dataHandler';

defineProps<{
  investmentProjectId: number;
  content?: unknown;
}>();

const { isLoading, error, filters } = useDashboardsChart();
const { fetchTableData, fetchBarData } = useTotalProduction('gas_utilization');

const chartData = ref<ChartData[]>([]);
const chartDataDetail = ref<TotalProductionNewData[]>([]);

const isShowTable = ref(false);
const dateForTable = ref('');
isLoading.value = true;

async function fetchChartData() {
  isLoading.value = true;

  try {
    // BarData
    chartData.value = await fetchBarData();
  } catch (e) {
    error.value = e as Error;
    console.error(e);
  } finally {
    isLoading.value = false;
  }

  // Table Data
  chartDataDetail.value = await fetchTableData();
}

const handleClickAlert = (idx: number, item: TotalProductionNewData) => {
  dateForTable.value = item.report_date;
  isShowTable.value = true;
};

watch(filters, fetchChartData);
onMounted(fetchChartData);
</script>

<style scoped lang="scss"></style>
