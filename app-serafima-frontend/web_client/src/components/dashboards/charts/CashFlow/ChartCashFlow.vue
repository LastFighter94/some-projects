<template>
  <CommonBarChart :data="data" :options="options" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { CashFlowNew } from 'src/api/gpun/models';
import {
  getDefaultDatasetLine,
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
} from 'src/components/dashboards/common/gpunChartDataHandler';

const props = defineProps<{
  chartData: CashFlowNew[];
}>();

const { generateLabelsPointStyle } = useChartOptions();
const { getLabelColor } = useDataset();

// Хардкод потому как не оч понимаю как тут еще завязаться
const indexFCF = 35;
const indexOCF = 33;
const indexICF = 34;

const data = computed(() => {
  const datasets = [
    getDefaultDatasetLine(getLabelColor(0), {
      label: getDatesetLabel(props.chartData, indexICF),
      data: getDateset(props.chartData, indexFCF),
      pointRadius: 0,
      yAxisID: 'yR',
    }),
    getDefaultDatasetBar(getLabelColor(1), {
      label: getDatesetLabel(props.chartData, indexICF),
      data: getDateset(props.chartData, indexICF),
      borderSkipped: true,
    }),
    getDefaultDatasetBar(getLabelColor(2), {
      label: getDatesetLabel(props.chartData, indexOCF),
      data: getDateset(props.chartData, indexOCF),
      borderSkipped: true,
    }),
  ];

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
          display: false,
        },
      },
      yR: {
        position: 'right',
        title: {
          display: false,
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
