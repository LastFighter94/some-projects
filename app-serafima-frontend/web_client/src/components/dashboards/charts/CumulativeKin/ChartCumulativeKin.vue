<template>
  <CommonBarChart :data="data" :options="options" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { GeologValuesNew } from 'src/api/gpun/models';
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

const { generateLabelsPointStyle } = useChartOptions();
const { getLabelColor } = useDataset();

const props = defineProps<{
  chartData: GeologValuesNew[];
}>();

// Хардкод потому как не оч понимаю как тут еще завязаться
const indexKin = 2;
const indexValue = 1;

const data = computed(
  () =>
    ({
      labels: getLabels(props.chartData),
      datasets: [
        getDefaultDatasetLine(getLabelColor(1), {
          label: getDatesetLabel(props.chartData, indexKin),
          data: getDateset(props.chartData, indexKin),
        }),
        getDefaultDatasetBar(getLabelColor(0), {
          label: getDatesetLabel(props.chartData, indexValue),
          data: getDateset(props.chartData, indexValue),
          yAxisID: 'yR',
        }),
      ],
    }) as ChartDataBar,
);

const options = computed(() =>
  getDefaultOptions({
    scales: {
      y: {
        title: {
          text: '%',
        },
      },
      yR: {
        min: 0,
        position: 'right',
        title: {
          text: 'тыс',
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
