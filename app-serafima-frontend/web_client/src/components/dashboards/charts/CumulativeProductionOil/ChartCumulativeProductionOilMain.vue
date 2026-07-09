<template>
  <DashboardBox title="Накопительная добыча">
    <div class="chart-container bg-inverted border">
      <GridLoader v-if="isLoading" />
      <ErrorData v-if="!isLoading && error" :error="error" />

      <template v-if="!isLoading && !error">
        <ChartCumulativeProductionOil
          :chartData
          :label1="filters.monitoring?.[0] ?? ''"
          :label2="filters.monitoring?.[1] ?? ''"
        />
      </template>
    </div>
  </DashboardBox>
</template>

<script setup lang="ts">
import dayjs from 'dayjs';
import { ref, watch, computed } from 'vue';
import {
  fetchOilProductionPlan,
  fetchOilProductionFact,
} from 'src/api/dashboard/api';
import { OilProductionPlan, OilProductionFact } from 'src/api/dashboard/models';
import { useMainStore } from 'src/stores/mainStore';
import { toFixedNumber } from 'src/common/formatNumber';
import { monthName } from 'src/common/library/month';
import { ChartData } from 'src/components/dashboards/charts/CumulativeProductionOil/models';
import { DashboardFilters } from 'src/components/dashboards/models';

const mainStore = useMainStore();

const isLoading = ref(false);
const error = ref<null | unknown>(null);
const chartData = ref<ChartData[]>([]);

const filters = computed(
  () =>
    ({
      monitoring: mainStore.filters.monitoring ?? [],
      period: mainStore.filters.period ?? {},
      investmentProjectId: mainStore.investmentProjectId,
    }) as DashboardFilters,
);

function addChartValues(
  scalesX: Array<ChartData>,
  data: { report_month: string; total_value: string }[],
  name: string,
) {
  const result = scalesX.map((item) => {
    const scope = data.find((el) => el.report_month === item.report_month);
    return {
      ...item,
      [name]: scope ? toFixedNumber(scope?.total_value ?? 0) : null,
    };
  });

  return result;
}

function calcCumulativeValues(dataX: Array<ChartData>, name: keyof ChartData) {
  function toCumulative(data: Array<number>): Array<number> {
    const cumulativeData: Array<number> = [];
    let sum = 0;
    data.forEach((value) => {
      sum += value;
      cumulativeData.push(sum);
    });
    return cumulativeData;
  }

  const valueArray = dataX.map(
    (el) => parseFloat((el[name] ?? 0).toString()) / 1000,
  );
  const valueCumulative = toCumulative(valueArray);
  return dataX.map((el, idx) => ({
    ...el,
    [name]: valueCumulative[idx],
  }));
}

function getScaleX(arrays: Array<{ report_month: string }[]>) {
  const uniqueMonths = new Set<string>();

  arrays.forEach((array) => {
    array.forEach((item) => {
      uniqueMonths.add(item.report_month);
    });
  });

  const dates = Array.from(uniqueMonths);

  const sortedDates = dates.sort((a, b) =>
    dayjs(a).isBefore(dayjs(b)) ? -1 : 1,
  );
  return sortedDates;
}

async function fetchData() {
  if (!filters.value.period) return;
  if (filters.value.investmentProjectId < 0) return;
  if (filters.value.monitoring.length < 1) return;

  isLoading.value = true;

  try {
    const promises = [
      fetchOilProductionFact({
        investment_project_id: filters.value.investmentProjectId,
        ...filters.value.period,
      }),
      fetchOilProductionPlan({
        investment_project_id: filters.value.investmentProjectId,
        ...filters.value.period,
        monitoring: filters.value.monitoring[0],
      }),
    ];

    if (filters.value.monitoring[1]) {
      promises.push(
        fetchOilProductionPlan({
          investment_project_id: filters.value.investmentProjectId,
          ...filters.value.period,
          monitoring: filters.value.monitoring[1],
        }),
      );
    }

    const results = await Promise.all(promises);
    const [responseFact, responsePlan1, responsePlan2] = results as [
      { data: OilProductionFact[] },
      { data: OilProductionPlan[] },
      { data: OilProductionPlan[] }?,
    ];

    const scalesX = getScaleX([
      responseFact?.data ?? [],
      responsePlan1?.data ?? [],
      responsePlan2?.data ?? [],
    ]);

    let resultObj = scalesX.map((el) => ({
      report_month: el,
      year: el.slice(0, 4),
      month: el.slice(5, 7),
      monthName: monthName[parseInt(el.slice(5, 7), 10) - 1],
    })) as ChartData[];

    resultObj = addChartValues(resultObj, responseFact?.data ?? [], 'fact');
    resultObj = calcCumulativeValues(resultObj, 'fact');

    resultObj = addChartValues(resultObj, responsePlan1?.data ?? [], 'plan1');
    resultObj = calcCumulativeValues(resultObj, 'plan1');

    if (responsePlan2?.data) {
      resultObj = addChartValues(resultObj, responsePlan2?.data ?? [], 'plan2');
      resultObj = calcCumulativeValues(resultObj, 'plan2');
    }

    chartData.value = resultObj;
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    isLoading.value = false;
  }
}

watch(filters, fetchData, { immediate: true });
</script>

<style scoped lang="scss">
.chart-container {
  width: 100%;
  height: 400px;
}
</style>
