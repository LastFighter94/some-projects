<template>
  <CommonBarChart :data="data" :options="options" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { DiscountFlowNew } from 'src/api/gpun/models';
import {
  getDefaultDatasetBar,
  getDefaultOptions,
  ChartDataBar,
  useChartOptions,
  useDataset,
} from 'src/components/dashboards/common/commonBarChartHelper';
import {
  getLabels,
  getDateset,
  getDatesetLabel,
  getCategories,
} from 'src/components/dashboards/common/gpunChartDataHandler';

const props = defineProps<{
  chartData: DiscountFlowNew[];
}>();

const { generateLabelsPointStyle } = useChartOptions();
const { getLabelColor } = useDataset();

const data = computed(() => {
  const id = getCategories(props.chartData)?.[0]?.id ?? null;

  const datasets =
    id !== null
      ? [
          getDefaultDatasetBar(getLabelColor(0), {
            label: getDatesetLabel(props.chartData, id),
            data: getDateset(props.chartData, id),
            borderSkipped: true,
          }),
        ]
      : [];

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
