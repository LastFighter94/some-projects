<template>
  <Line ref="chartRef" :data="data" :options="options" />
</template>

<script setup lang="ts">
import dayjs from 'dayjs';
import { computed, ref } from 'vue';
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
  TooltipItem,
  ChartOptions,
  ChartData,
} from 'chart.js';
import { Line } from 'vue-chartjs';
import annotationPlugin from 'chartjs-plugin-annotation';
import { toFixedNumber } from 'src/common/formatNumber';
import { ChartData as ChartDataOil } from 'src/components/dashboards/charts/CumulativeProductionOil/models';

const props = defineProps<{
  chartData: ChartDataOil[];
  label1: string;
  label2: string;
}>();

const chartRef = ref();

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  annotationPlugin,
);

function getLabels() {
  return props.chartData.map((el, idx) =>
    idx === 0
      ? `${el.monthName} ${el.year}`
      : el.month === '01'
        ? el.year
        : el.monthName,
  );
}

function getMaxValue() {
  const maxValue = props.chartData.reduce(
    (max, el) => Math.max(max, el.plan1 ?? 0, el.plan2 ?? 0, el.fact ?? 0),
    0,
  );
  const max20 = maxValue * 1.05;
  // Умное округление
  const countDigits = Math.floor(Math.log10(Math.abs(max20)));
  const factor = 10 ** Math.max(countDigits - 1, 1);
  return Math.ceil(max20 / factor) * factor;
}

function getCurrentX() {
  return props.chartData.findIndex(
    (el) =>
      el.month === dayjs().format('MM') && el.year === dayjs().format('YYYY'),
  );
}

function getDateset(key: 'plan1' | 'plan2' | 'fact'): Array<number | null> {
  const currentIdx = getCurrentX();
  const isFuture = (idx: number) => idx > currentIdx && key === 'fact';
  return props.chartData.map((el, idx) =>
    isFuture(idx) ? null : (el[key] ?? null),
  );
}

type ChartDataBar = ChartData<'bar'>;
type ChartDataLine = ChartData<'line', (number | null)[], unknown>;

type Dataset = ChartDataBar | ChartDataLine;

const datasetByMonitoring: Dataset['datasets'] = [
  {
    label: 'Факт',
    backgroundColor: '#209372',
    borderColor: '#209372',
    borderWidth: 2,
    data: getDateset('fact'),
    tension: 0.4,
    xAxisID: 'x',
    pointRadius: 0,
    pointHoverRadius: 4,
    type: 'line',
  },
  {
    label: props.label1,
    backgroundColor: '#fcc550',
    borderColor: '#fcc550',
    borderWidth: 2,
    data: getDateset('plan1'),
    borderDash: [10, 5],
    tension: 0.4,
    xAxisID: 'x',
    pointRadius: 0,
    pointHoverRadius: 4,
    type: 'line',
  },
  {
    label: props.label2 ?? '',
    backgroundColor: '#6bd3b3',
    borderColor: '#6bd3b3',
    borderWidth: 2,
    data: getDateset('plan2'),
    borderDash: [10, 5],
    tension: 0.4,
    xAxisID: 'x',
    pointRadius: 0,
    pointHoverRadius: 4,
    type: 'line',
  },
];

const data = computed<ChartDataLine>(() => ({
  labels: getLabels(),
  datasets: [...datasetByMonitoring.filter((el) => el.label)],
}));

const options = computed<ChartOptions<'line'>>(
  () =>
    ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index', // Обеспечивает захват по оси X
        intersect: false, // Тултип будет показываться при наведении на любой участок по X
      },
      scales: {
        x: {
          title: {
            display: false,
            text: 'Месяцы',
          },
        },
        y: {
          min: 0,
          max: getMaxValue(),
          title: {
            display: true,
            text: 'млн. тонн',
          },
          // beginAtZero: true,
        },
      },
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: {
            boxHeight: 0,
            padding: 16,
          },
          title: {
            display: false,
            text: '',
            padding: 10,
          },
        },
        datalabels: {
          display: false,
        },
        annotation: {
          annotations: {
            lineCurrentMonth: {
              type: 'line',
              xMin: getCurrentX(),
              xMax: getCurrentX(),
              borderColor: '#20937233',
              borderWidth: 3,
              borderDash: [15, 15],
            },
          },
        },
        tooltip: {
          bodyFont: {
            size: 13,
          },
          boxPadding: 8,
          padding: 8,
          bodySpacing: 6,
          callbacks: {
            title(tooltipItems: TooltipItem<'line'>[]) {
              const item = tooltipItems[0];
              const rawData = props.chartData[item.dataIndex];

              return rawData?.month
                ? `${rawData.monthName} ${rawData.year}`
                : `${item.label}`;
            },

            label(context: TooltipItem<'line'>): string {
              if (context.raw !== null) {
                return `${context.dataset.label}: ${toFixedNumber(String(context.raw), 3)}`;
              }

              return '';
            },
          },
        },
      },
    }) as ChartOptions<'line'>,
);
</script>

<style scoped lang="scss"></style>
