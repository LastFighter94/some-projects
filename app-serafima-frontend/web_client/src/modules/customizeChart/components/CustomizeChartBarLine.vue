<template>
  <Bar
    v-if="barData && barOptions && chartType === 'bar'"
    :data="barData"
    :options="barOptions"
  />
  <Line
    v-if="lineData && lineOptions && chartType === 'line'"
    :data="lineData"
    :options="lineOptions"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue';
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
  ArcElement,
  ChartOptions,
  ChartData,
  ChartType,
} from 'chart.js';
import { Bar, Line } from 'vue-chartjs';
import annotationPlugin from 'chartjs-plugin-annotation';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  annotationPlugin,
);

const props = defineProps<{
  data: ChartData;
  options: ChartOptions;
  chartType: ChartType;
}>();

const barOptions = computed(() => props.options as ChartOptions<'bar'>);
const barData = computed(() => props.data as ChartData<'bar'>);

const lineData = computed(() => props.data as ChartData<'line'>);
const lineOptions = computed(() => props.options as ChartOptions<'line'>);
</script>
