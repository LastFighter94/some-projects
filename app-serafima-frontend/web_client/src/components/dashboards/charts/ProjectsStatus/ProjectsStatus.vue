<template>
  <Doughnut :data="dataDoughnut" :options="options" />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import annotationPlugin from 'chartjs-plugin-annotation';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartOptions,
  ChartData,
} from 'chart.js';
import { Doughnut } from 'vue-chartjs';

const props = defineProps<{
  labels: string[];
  chartData: number[];
}>();

const customPluginProjectStatus = {
  id: 'customPluginProjectStatus',
  // Custom plugin to draw text in the center
  beforeDatasetsDraw(chart: {
    /* eslint-disable */
    ctx: any;
    data: { datasets: { data: any[] }[] };
    width: number;
    height: number;
    options: any;
  }) {
    // Проверка идентификатора графика
    if (chart.options.customPluginId === 'projectStatusChart') {
      const { ctx } = chart;
      const total = chart.data.datasets[0].data.reduce(
        (acc, val) => acc + val,
        0,
      );
      const centerX = chart.width / 2;
      const centerY = chart.height / 2;

      ctx.save();
      ctx.font = '20px Arial'; // Customize font style and size
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#000'; // Text color
      ctx.fillText('Итого: ' + String(total), centerX, centerY); // Draw total in center

      ctx.restore();
    }
  },
};

// Регистрация необходимых компонентов
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  customPluginProjectStatus,
  annotationPlugin,
);

// Пример данных для графика
const data = ref({
  labels: props.labels,
  datasets: [
    {
      label: ' количество',
      data: props.chartData, // Замените на ваши значения
      backgroundColor: ['#2596be', '#454e7c', '#5ac189'],
    },
  ],
});

// Вычисляемое свойство для данных графика
const dataDoughnut = computed(() => data.value as ChartData<'doughnut'>);

// Опции для графика
const options = computed<ChartOptions<'doughnut'>>(() => ({
  responsive: true,
  maintainAspectRatio: false,
  customPluginId: 'projectStatusChart', // Идентификатор графика
  plugins: {
    legend: {
      position: 'bottom',
    },
    tooltip: {
      bodyFont: {
        size: 13,
      },
    },
    title: {
      display: true,
      // text: 'Пример Doughnut Диаграммы',
    },
  },
}));
</script>
