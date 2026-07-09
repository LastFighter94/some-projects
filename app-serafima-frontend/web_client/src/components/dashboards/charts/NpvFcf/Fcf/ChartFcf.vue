<template>
  <CommonBarChart :data="data" :options="options" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { NpvFcfItem } from 'src/api/npvFcf/models';
import { ChartDataBar } from 'src/components/dashboards/common/commonBarChartHelper';
import {
  getLabels,
  getFcfApprovedData,
  getApprovedDatasets,
  getAccumData,
  getAccumDatasets,
  getOptions,
} from '../ChartNpvFcfData';

const props = defineProps<{
  chartData: NpvFcfItem[];
}>();

// Bars
const fcfApprovedData = computed(() => getFcfApprovedData(props.chartData));
const fcfApprovedDatasets = computed(() =>
  getApprovedDatasets(fcfApprovedData.value),
);

// Lines
const fcfAccumData = computed(() => getAccumData(props.chartData));
const fcfAccumDatasets = computed(() =>
  getAccumDatasets(fcfAccumData.value, fcfApprovedDatasets.value.length),
);

const data = computed(
  () =>
    ({
      labels: getLabels(props.chartData),
      datasets: [...fcfAccumDatasets.value, ...fcfApprovedDatasets.value],
    }) as ChartDataBar,
);

const options = computed(() => getOptions(data.value));
</script>
