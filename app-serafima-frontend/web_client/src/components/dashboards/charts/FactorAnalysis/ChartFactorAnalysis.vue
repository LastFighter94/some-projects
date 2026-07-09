<template>
  <Bar ref="chartRef" :data="data" :options="options" />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  TooltipItem,
  ChartOptions,
  ChartData,
} from 'chart.js';
import { Bar } from 'vue-chartjs';
import annotationPlugin from 'chartjs-plugin-annotation';
import ChartJSPluginDatalabels, { Context } from 'chartjs-plugin-datalabels';
import { FactorAnalysisGasProduction } from 'src/api/factorAnalysis/models';

import {
  getLabels,
  getDateset,
  getBackgroundColors,
  getFormattedLabel,
} from './ChartFactorAnalysisData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  ChartJSPluginDatalabels,
  annotationPlugin,
);

const props = defineProps<{
  chartData: FactorAnalysisGasProduction[];
}>();

const chartRef = ref();

type ChartDataBar = ChartData<'bar'>;

const data = computed(
  () =>
    ({
      labels: getLabels(props.chartData),
      datasets: [
        {
          backgroundColor: getBackgroundColors(props.chartData),
          borderColor: getBackgroundColors(props.chartData),
          borderWidth: 10,
          borderSkipped: true,
          data: getDateset(props.chartData),
        },
      ],
    }) as ChartDataBar,
);

const options = computed(
  () =>
    ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false,
      },
      scales: {
        x: {
          title: {
            display: false,
          },
        },
        y: {
          title: {
            display: false,
          },
        },
      },
      plugins: {
        legend: {
          display: false,
        },
        datalabels: {
          anchor: 'end',
          align: 'end',
          color: '#000',
          font: {
            size: 11,
          },
          offset: -5,
          formatter: (_, context: Context) =>
            getFormattedLabel(context, props.chartData),
        },
        tooltip: {
          bodyFont: {
            size: 13,
          },
          boxPadding: 8,
          padding: 8,
          bodySpacing: 6,
          callbacks: {
            title: () => '',
            label: (context: TooltipItem<'bar'>) =>
              getFormattedLabel(context, props.chartData),
          },
        },
      },
    }) as ChartOptions<'bar' | 'line'>,
);
</script>
