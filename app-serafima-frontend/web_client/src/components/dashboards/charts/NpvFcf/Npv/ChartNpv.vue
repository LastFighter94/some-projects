<template>
  <CommonBarChart :data="data" :options="options" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { NpvFcfItem } from 'src/api/npvFcf/models';
import { ChartDataBar } from 'src/components/dashboards/common/commonBarChartHelper';
import {
  getLabels,
  getNpvApprovedData,
  getApprovedDatasets,
  getAccumData,
  getAccumDatasets,
  getOptions,
} from '../ChartNpvFcfData';

const props = defineProps<{
  chartData: NpvFcfItem[];
}>();

// Bars
const npvApprovedData = computed(() => getNpvApprovedData(props.chartData));
const npvApprovedDatasets = computed(() =>
  getApprovedDatasets(npvApprovedData.value),
);

// Lines
const npvAccumData = computed(() => getAccumData(props.chartData));
const npvAccumDatasets = computed(() =>
  getAccumDatasets(npvAccumData.value, npvApprovedDatasets.value.length),
);

const data = computed(
  () =>
    ({
      labels: getLabels(props.chartData),
      datasets: [...npvAccumDatasets.value, ...npvApprovedDatasets.value],
    }) as ChartDataBar,
);

const options = computed(() => getOptions(data.value));
</script>
