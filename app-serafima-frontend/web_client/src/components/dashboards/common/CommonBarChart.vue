<template>
  <Bar
    v-if="props.data && props.options"
    ref="chartRef"
    :data="props.data"
    :options="props.options"
    @click="onClick"
    @mousemove="onMouseMove"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  // TooltipItem,
  ChartOptions,
  ChartData,
} from 'chart.js';
import { getElementAtEvent, Bar } from 'vue-chartjs';
import annotationPlugin from 'chartjs-plugin-annotation';

const props = defineProps<{
  data: ChartData<'bar'>;
  options: ChartOptions<'bar'>;
}>();

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  annotationPlugin,
);

const chartRef = ref();

const emit = defineEmits(['click', 'mousemove']);

const getDatasetKeyByEvent = (
  event: MouseEvent,
  chart: ChartJS,
  datasets: Array<object>,
): string => {
  if (!chart) {
    return '';
  }

  const el = getElementAtEvent(chart, event)?.[0];

  const idx = el?.datasetIndex ?? 0;
  const dataset = datasets[idx];
  const key = 'key' in dataset ? dataset.key : '';

  return String(key);
};

function onClick(event: MouseEvent) {
  const chart = chartRef.value?.chart as ChartJS;

  if (!chart || !event) {
    return;
  }

  const el = getElementAtEvent(chart, event)?.[0];
  const key = getDatasetKeyByEvent(event, chart, props.data.datasets);

  if (!el || !key) {
    return;
  }

  emit('click', el, key, chart);
}

function onMouseMove(event: MouseEvent) {
  const chart = chartRef.value?.chart as ChartJS;

  if (!chart || !event) {
    return;
  }

  const el = getElementAtEvent(chart, event)?.[0];
  const key = getDatasetKeyByEvent(event, chart, props.data.datasets);

  if (!el || !key) {
    return;
  }

  emit('mousemove', el, key, chart);
}
</script>
