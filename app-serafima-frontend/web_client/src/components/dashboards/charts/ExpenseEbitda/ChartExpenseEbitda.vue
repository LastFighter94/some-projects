<template>
  <CommonBarChart :data="data" :options="options" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ExpenseStructureNew } from 'src/api/gpun/models';
import {
  getDefaultDatasetBar,
  getDefaultOptions,
  ChartDataBar,
  useDataset,
  useChartOptions,
} from 'src/components/dashboards/common/commonBarChartHelper';
import {
  getLabels,
  getDateset,
  getSortedCategories,
} from 'src/components/dashboards/common/gpunChartDataHandler';

const props = defineProps<{
  chartData: ExpenseStructureNew[];
}>();

const { getLabelColor } = useDataset();
const { generateLabelsPointStyle } = useChartOptions();

const priorityCategories = [
  'Постоянные',
  'Переменные',
  'НИ',
  'НДПИ',
  'НДД',
  'Ebitda',
];

const data = computed(() => {
  const category = getSortedCategories(props.chartData, priorityCategories);
  const datasets = category.map((item, idx) =>
    getDefaultDatasetBar(getLabelColor(idx), {
      label: item.category_name,
      data: getDateset(props.chartData, item.id),
      borderSkipped: true,
      stack: 'stack',
    }),
  );

  return {
    labels: getLabels(props.chartData),
    datasets,
  } as ChartDataBar;
});

const options = computed(() =>
  getDefaultOptions({
    scales: {
      y: {
        title: {
          display: true,
          text: 'млн руб',
        },
      },
    },
    plugins: {
      legend: {
        labels: {
          ...generateLabelsPointStyle(data.value),
        },
      },
    },
  }),
);
</script>
