<template>
  <CommonBarChart :data="data" :options="options" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { CapexYearsNew } from 'src/api/gpun/models';
import {
  getDefaultDatasetLine,
  getDefaultDatasetBar,
  getDefaultOptions,
  ChartDataBar,
  useDataset,
  useChartOptions,
} from 'src/components/dashboards/common/commonBarChartHelper';
import {
  getLabels,
  getDateset,
} from 'src/components/dashboards/common/gpunChartDataHandler';

const props = defineProps<{
  chartData: CapexYearsNew[];
}>();

const { getLabelColor } = useDataset();
const { generateLabelsPointStyle } = useChartOptions();

const infrastructureLineId = 5;
const infrastructureBarId = 3;
const wellBarId = 4;
const wellLineId = 6;

const data = computed(
  () =>
    ({
      labels: getLabels(props.chartData),
      datasets: [
        getDefaultDatasetLine(getLabelColor(0), {
          label: 'Инфраструктура',
          data: getDateset(props.chartData, infrastructureLineId),
          yAxisID: 'yR',
          fill: true,
          backgroundColor: getLabelColor(0, 0.1),
        }),
        getDefaultDatasetLine(getLabelColor(1), {
          label: 'Скважины',
          data: getDateset(props.chartData, wellLineId),
          yAxisID: 'yR',
          fill: true,
          backgroundColor: getLabelColor(1, 0.1),
        }),
        getDefaultDatasetBar(getLabelColor(2), {
          label: 'Инфраструктура',
          data: getDateset(props.chartData, infrastructureBarId),
          borderSkipped: true,
          stack: 'stack',
        }),
        getDefaultDatasetBar(getLabelColor(3), {
          label: 'Скважины',
          data: getDateset(props.chartData, wellBarId),
          borderSkipped: true,
          stack: 'stack',
        }),
      ],
    }) as ChartDataBar,
);

const options = computed(() =>
  getDefaultOptions({
    scales: {
      yR: {
        min: 0,
        position: 'right',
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
