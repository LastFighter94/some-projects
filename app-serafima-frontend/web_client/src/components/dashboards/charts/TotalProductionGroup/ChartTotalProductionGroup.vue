<template>
  <CommonBarChart
    v-if="isReady"
    :data="data"
    :options="options"
    @click="onClickDanger"
    @mousemove="onMouseMoveDanger"
  />
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import {
  getDefaultOptions,
  ChartDataBar,
} from 'src/components/dashboards/common/commonBarChartHelper';
import { Chart as ChartJS, TooltipItem } from 'chart.js';
import { chartLabelColors } from 'src/common/library/colors';
import { hexToRgba } from 'src/common/hexToRgba';
import { toFixedNumber } from 'src/common/formatNumber';
import { useChartOptions } from 'src/composables/useChartOptions';
import { TotalProductionNewData } from 'src/api/dashboard/models';
import dayjs from 'dayjs';
import { monthName } from 'src/common/library/month';

const props = defineProps<{
  chartData: Array<
    TotalProductionNewData & {
      nameMonitoring0?: string;
      nameMonitoring1?: string;
      monitoring0?: number;
      monitoring1?: number;
    }
  >;
}>();

const emit = defineEmits(['showDetail']);

const { generateLabelsPointStyle } = useChartOptions();

const isReady = ref(false);

const dangerImg = new Image(16, 16);
dangerImg.src = '/image/dashboards/danger.png';

const getDateInfo = (date: string) => {
  if (!date) {
    return { year: '', monthNumber: 0, monthIndex: 0, monthString: '' };
  }
  const [year, month] = date.split('-');
  const monthNumber = Number(month);
  const monthIndex = monthNumber - 1;
  const monthString = monthName[monthIndex];

  return { year, monthNumber, monthIndex, monthString };
};

const getCurrentX = (data: TotalProductionNewData[]) =>
  // eslint-disable-next-line camelcase
  data.findIndex(({ report_date }) => {
    const { year, monthIndex } = getDateInfo(report_date);
    const currentYear = dayjs().year().toString();
    const currentMonth = dayjs().month().toString();
    return String(year) === currentYear && String(monthIndex) === currentMonth;
  });

const data = computed(() => {
  const labels = props.chartData.map((item) => {
    const date = getDateInfo(item.report_date);
    return date.monthIndex
      ? `${date.monthString}`
      : `${date.monthString} ${date.year}`;
  });

  const monitoring0 = props.chartData?.[0]?.nameMonitoring0 && {
    label: props.chartData[0].nameMonitoring0,
    backgroundColor: '#fcc550',
    borderColor: '#fcc550',
    borderWidth: 2,
    data: props.chartData.map((item) => item.monitoring0),
    borderDash: [10, 5],
    tension: 0.4,
    xAxisID: 'x',
    pointRadius: 0,
    pointHoverRadius: 4,
    type: 'line',
  };

  const monitoring1 = props.chartData?.[0]?.nameMonitoring1 && {
    label: props.chartData[0].nameMonitoring1,
    backgroundColor: '#6bd3b3',
    borderColor: '#6bd3b3',
    borderWidth: 2,
    data: props.chartData.map((item) => item.monitoring1),
    borderDash: [10, 5],
    tension: 0.4,
    xAxisID: 'x',
    pointRadius: 0,
    pointHoverRadius: 4,
    type: 'line',
  };

  const monitoringLine = [];
  if (monitoring0) {
    monitoringLine.push(monitoring0);
  }
  if (monitoring1) {
    monitoringLine.push(monitoring1);
  }

  const datasets = [
    ...monitoringLine,

    {
      label: 'План (СГ)',
      borderColor: chartLabelColors.chartBlue,
      backgroundColor: hexToRgba(chartLabelColors.chartBlue, 0.3),
      borderWidth: 1,
      data: props.chartData.map((item) => item.accum_plan),
      stack: 'planStack',
      key: 'plan',
    },
    {
      label: 'План (СГ накопл.)',
      borderColor: chartLabelColors.chartBlue,
      backgroundColor: hexToRgba(chartLabelColors.chartBlue, 0.5),
      borderWidth: 1,
      data: props.chartData.map((item) => item.plan - item.accum_plan),
      stack: 'planStack',
      key: 'accum_plan',
    },
    {
      label: 'Факт',
      borderColor: chartLabelColors.chartGreen,
      backgroundColor: hexToRgba(chartLabelColors.chartGreen, 0.3),
      borderWidth: 1,
      data: props.chartData.map((item) => item.fact),
    },
    {
      label: '',
      key: 'danger',
      borderColor: chartLabelColors.chartDarkYellow,
      backgroundColor: chartLabelColors.chartDarkYellow,
      borderWidth: 0,
      pointRadius: 0,
      pointHoverRadius: 0,
      data: props.chartData.map((item) => item.deviation_day),
      type: 'line',
    },
    {
      label: '',
      key: 'dangerAlert',
      borderColor: chartLabelColors.chartDarkYellow,
      backgroundColor: chartLabelColors.chartDarkYellow,
      borderWidth: 0,
      data: props.chartData.map((item) =>
        item.deviation_day < 0 ? Math.max(item.plan, item.fact) * 1.1 : null,
      ),
      pointStyle: dangerImg,
      type: 'line',
    },
  ];

  return {
    labels,
    datasets,
  } as ChartDataBar;
});

const options = computed(() =>
  getDefaultOptions({
    scales: {
      y: {
        min: 0,
      },
    },
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        labels: {
          ...generateLabelsPointStyle(data.value),
        },
        title: {
          display: false,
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
            const { report_date: date } = rawData;
            const { year, monthString } = getDateInfo(date);

            return `${monthString} ${year}`;
          },
          label(context: TooltipItem<'line'>): string {
            if (
              'key' in context.dataset &&
              context.dataset.key === 'dangerAlert'
            ) {
              return '';
            }

            if (
              'key' in context.dataset &&
              context.dataset.key === 'plan' &&
              context.raw !== null
            ) {
              const rawMock = props.chartData[context.dataIndex];
              return `${context.dataset.label}: ${toFixedNumber(Number(rawMock.plan), 3)}`;
            }
            if (
              'key' in context.dataset &&
              context.dataset.key === 'accum_plan' &&
              context.raw !== null
            ) {
              const rawMock = props.chartData[context.dataIndex];
              return `${context.dataset.label}: ${toFixedNumber(Number(rawMock.accum_plan), 3)}`;
            }

            if (
              'key' in context.dataset &&
              context.dataset.key === 'danger' &&
              context.raw !== null
            ) {
              return `Отклонение: ${toFixedNumber(Number(context.raw), 3)}`;
            }

            if (context.raw !== null && context.raw !== undefined) {
              return `${context.dataset.label}: ${context.raw}`;
            }

            return '';
          },
        },
      },
      annotation: {
        annotations: {
          lineCurrentMonth: {
            type: 'line',
            xMin: getCurrentX(props.chartData),
            xMax: getCurrentX(props.chartData),
            borderColor: '#20937233',
            borderWidth: 3,
            borderDash: [15, 15],
          },
        },
      },
    },
  }),
);

function onClickDanger(el: { index: number }, key: string, chart: ChartJS) {
  if (key === 'dangerAlert') {
    const chartItemData = props.chartData[el.index];

    emit('showDetail', el.index, chartItemData, chart);
  }
}

function onMouseMoveDanger(el: unknown, key: string, chart: ChartJS) {
  chart.canvas.style.cursor = key === 'dangerAlert' ? 'pointer' : 'default';
}

onMounted(() => {
  isReady.value = true;
});
</script>
