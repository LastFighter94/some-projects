import { ChartData, ChartType } from 'chart.js';
import { chartLabelColors } from 'src/common/library/colors';
import dayjs from 'dayjs';
import {
  CustomizeChartData,
  DatasetSettings,
  CustomizeChartOptions,
} from '../types';

export type { ChartOptions, ChartType } from 'chart.js';

function getColor(index: number) {
  const colorList = Object.values(chartLabelColors);
  return colorList[index % colorList.length];
}

function getSpecificColor(
  name: string,
  values: Array<number | [number, number] | null>,
  transparent: boolean,
) {
  if (name === 'RedGreen') {
    return values.map((value) => {
      const numberValue = Array.isArray(value) ? value[1] - value[0] : value;

      return numberValue && numberValue > 0
        ? chartLabelColors.chartGreen
        : chartLabelColors.chartRed;
    });
  }

  return transparent && name.length === 7 && name.startsWith('#')
    ? `${name}CC`
    : name;
}

function getFormattedLabel(
  label: string,
  idx: number,
  format: 'day' | 'month' | 'year' | 'text',
) {
  switch (format) {
    case 'day':
      return dayjs(label).format('DD.MM.YYYY');
    case 'year':
      return dayjs(label).format('YYYY');
    case 'month': {
      const d = dayjs(label as string);
      const showYear = idx === 0 || d.month() === 0;
      return showYear ? d.format('MMM YYYY') : d.format('MMM');
    }
    default:
      return label;
  }
}

export function convertChartData(
  rawData: CustomizeChartData[],
  settings: DatasetSettings[],
  options: CustomizeChartOptions,
) {
  const resultData: ChartData = {
    datasets: [],
    labels: [],
  };

  // LABELS (x-axis)
  const labels = new Set<string>();
  rawData.forEach((set) => {
    set.data?.forEach((item) => labels.add(item.axis));
  });
  let datasetLabels = Array.from(labels);

  // Sort for date
  if (['day', 'month', 'year'].includes(options.formatLabel)) {
    datasetLabels = datasetLabels.sort((a, b) =>
      dayjs(a).isBefore(dayjs(b)) ? -1 : 1,
    );
  }

  resultData.labels = datasetLabels?.map((label, idx) =>
    getFormattedLabel(label, idx, options.formatLabel),
  );

  // DATASETS (y-axis)
  rawData.forEach((set, index: number) => {
    const setting = settings.find((item) => item.key === set.dataset);
    const data =
      datasetLabels?.map((y) => {
        const x = set.data?.find((item) => item.axis === y);
        return x?.value ?? null;
      }) ?? [];

    let color: string[] | string = getSpecificColor(
      setting?.color || getColor(index),
      data,
      options.transparent,
    );

    if (setting?.type === 'doughnut') {
      color = Object.values(chartLabelColors);
    }

    resultData.datasets.push({
      backgroundColor: color,
      borderColor: color,
      label: set.label,
      fill: false,
      data,
      yAxisID: setting?.yAxis || 'y',
      type: (setting?.type || 'bar') as ChartType,
      order: setting?.order ?? (index + 1 || 1),
      spanGaps: setting?.spanGaps || false,
      stack: setting?.stack || undefined,
      tension: setting?.tension || 0,
    });
  });

  return resultData as ChartData;
}
