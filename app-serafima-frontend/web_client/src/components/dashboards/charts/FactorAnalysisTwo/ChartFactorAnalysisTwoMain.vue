<template>
  <DashboardChartWrapper :isLoading :error :info>
    <ChartFactorAnalysisTwo :chartData="chartData" />
  </DashboardChartWrapper>
</template>

<script setup lang="ts">
// import { ref, watch, computed } from 'vue';
import { ref, watch } from 'vue';
import { useDashboardsChart } from 'src/components/dashboards/charts/useDashboardsChart';
// import { getMonitoring } from 'src/components/dashboards/common/gpunChartDataHandler';
// import {fetchFactorAnalysis, fetchFactorAnalysisGasProduction} from 'src/api/factorAnalysis/api';
import { fetchFactorAnalysis } from 'src/api/factorAnalysis/api';
import {
  FactorAnalysis,
  FactorAnalysisExtended,
} from 'src/api/factorAnalysis/models';

defineProps<{
  investmentProjectId: number;
  content?: unknown;
}>();

const { isLoading, error, filters, fetchData, info } = useDashboardsChart();
// const { isLoading, error, filters, info } = useDashboardsChart();

const chartData = ref<FactorAnalysisExtended[]>([]);
// const monitoring = computed(() => getMonitoring(chartData.value));
//
// console.log(monitoring);
// вверху - строка

function reorderArray(data: FactorAnalysis[]) {
  if (!data || !data || data.length < 2) {
    return data as FactorAnalysisExtended[]; // Возвращаем исходный массив, если он пустой или содержит менее двух элементов
  }

  const items = [...data]; // Создаем копию массива, чтобы не изменять исходный

  let maxElementIndex = 0;
  let secondMaxElementIndex = -1;

  // Находим индекс элемента с максимальным calculation_result
  for (let i = 1; i < items.length; i++) {
    if (
      items[i].calculation_result > items[maxElementIndex].calculation_result
    ) {
      maxElementIndex = i;
    }
  }

  // Находим индекс элемента со вторым по величине calculation_result
  for (let i = 0; i < items.length; i++) {
    if (i !== maxElementIndex) {
      if (
        secondMaxElementIndex === -1 ||
        items[i].calculation_result >
          (items[secondMaxElementIndex]?.calculation_result || -Infinity)
      ) {
        secondMaxElementIndex = i;
      }
    }
  }

  // Сохраняем элементы
  const maxElement = items[maxElementIndex];
  const secondMaxElement = items[secondMaxElementIndex];

  // Удаляем элементы из массива (чтобы не было дубликатов)
  items.splice(maxElementIndex, 1);

  // Если secondMaxElementIndex был после maxElementIndex, нужно скорректировать индекс
  if (secondMaxElementIndex > maxElementIndex) {
    secondMaxElementIndex--;
  }
  items.splice(secondMaxElementIndex, 1);

  // Добавляем элементы в начало и конец
  items.unshift(maxElement);
  items.push(secondMaxElement);

  // Обогащаем данные элемента короткой подписью для оси X
  const result = items.map((item) => {
    const { metric } = item;
    const shortMetricTick =
      metric.length > 20 ? `${metric.slice(0, 17)}...` : metric;

    return {
      ...item,
      shortMetricTick,
    };
  });

  return result; // Возвращаем измененный массив
}

async function fetchChartData() {
  const response = await fetchData(fetchFactorAnalysis, {}, 0, 0);
  // const response = await fetchFactorAnalysis({
  //   investment_project_id: 1,
  //   monitoring_version: 1683,
  // });

  // dirty hack
  chartData.value = reorderArray(response?.items ?? []);
  // chartData.value = response?.items ?? [];

  info.value = null;
}

watch(filters, fetchChartData, { immediate: true });
</script>

<style scoped lang="scss"></style>
