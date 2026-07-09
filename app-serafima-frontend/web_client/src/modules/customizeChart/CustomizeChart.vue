<template>
  <CustomizeChartBarLine
    v-if="chartType === 'bar' || chartType === 'line'"
    :data="data"
    :options="options"
    :chartType="chartType"
  />
  <CustomizeChartDoughnut
    v-else-if="chartType === 'doughnut'"
    :data="data"
    :options="options"
    :chartType="chartType"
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
  // TooltipItem,
  ChartOptions,
  ChartData,
  ChartType,
} from 'chart.js';
import annotationPlugin from 'chartjs-plugin-annotation';
import { CustomizeChartType } from 'src/modules/chartPlayground';
import { centerTextPlugin } from 'src/modules/customizeChart/plugins/doughnut/centerTextPlugin';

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
  centerTextPlugin,
);

const props = defineProps<{
  data: ChartData;
  options: ChartOptions;
  type: CustomizeChartType;
}>();

const chartType = computed<ChartType>(() =>
  props.type === 'mixed' ? 'bar' : ((props.type || 'bar') as ChartType),
);
</script>
