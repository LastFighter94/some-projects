<template>
  <div class="forecast-chart">
    <Bar ref="chartRef" :data="dataBar" :options="options" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
  ChartData,
} from 'chart.js';
import { Bar } from 'vue-chartjs';
import annotationPlugin from 'chartjs-plugin-annotation';

const props = defineProps<{
  labels: (string | number)[];
  categories: Record<string, Array<number | string>>;
}>();

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  annotationPlugin,
);

const chartRef = ref();

const colorsByIndex: Record<number, string> = {
  0: 'rgba(80,159,247,255)',
  1: 'rgb(74,212,166)',
  2: 'rgba(249,179,35,255)',
  3: 'rgba(245,69,97,255)',
};

const datasets: {
  label: string;
  data: (string | number)[];
  backgroundColor: () => string;
}[] = [];

Object.keys(props.categories).forEach((i, index) => {
  datasets.push({
    label: i,
    data: props.categories[i],
    backgroundColor: () => colorsByIndex[index],
  });
});

const data = ref({
  labels: props.labels,
  datasets,
});

const dataBar = computed(() => data.value as ChartData<'bar'>);

const options = computed<ChartOptions<'line' | 'bar'>>(
  () =>
    ({
      maintainAspectRatio: false,
      interaction: {
        mode: 'index', // Обеспечивает захват по оси X
        intersect: false, // Тултип будет показываться при наведении на любой участок по X
      },
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
        },
        datalabels: {
          display: false,
        },
      },
      responsive: true,
      scales: {
        x: {
          stacked: true,
        },
        y: {
          stacked: true,
          min: 0, // Set the minimum value of the Y-axis to 0
          suggestedMin: 0, // Suggest a minimum value to avoid negative axis
        },
      },
    }) as ChartOptions<'line' | 'bar'>,
);
</script>

<style scoped lang="scss">
.forecast-chart {
  height: 400px;
}
</style>
