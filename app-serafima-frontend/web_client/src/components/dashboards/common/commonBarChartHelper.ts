import { toFixedNumber } from 'src/common/formatNumber';
import merge from 'lodash.merge';
import {
  // Chart as ChartJS,
  // CategoryScale,
  // LinearScale,
  // PointElement,
  // LineElement,
  // BarElement,
  // Title,
  // Tooltip,
  // Legend,
  //
  TooltipItem,
  ChartOptions,
  ChartData,
  ChartTypeRegistry,
} from 'chart.js';
import { chartLabelColors } from 'src/common/library/colors';

export { chartLabelColors } from 'src/common/library/colors';
export { useDataset } from 'src/composables/useDataset';
export { useChartOptions } from 'src/composables/useChartOptions';

export type ChartDataType = ChartData;
export type ChartDataBar = ChartData<'bar'>;
type ChartDataset<T extends keyof ChartTypeRegistry = 'bar'> =
  ChartData<T>['datasets'];

export function getDefaultDatasetLine(
  color: string,
  options: ChartDataset<'line'>[number],
) {
  return {
    backgroundColor: color || chartLabelColors.chartYellow,
    borderColor: color || chartLabelColors.chartYellow,
    borderWidth: 2,
    tension: 0.4,
    xAxisID: 'x',
    yAxisID: 'y',
    pointRadius: 2,
    pointHoverRadius: 4,
    type: 'line',
    ...options,
  };
}

export function getDefaultDatasetBar(
  color: string,
  options: ChartDataset[number],
) {
  return {
    backgroundColor: color || chartLabelColors.chartGreen,
    borderColor: color || chartLabelColors.chartGreen,
    borderWidth: 2,
    xAxisID: 'x',
    yAxisID: 'y',
    ...options,
  };
}

export function getDefaultOptions(options: object) {
  const defaultOptions = {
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
        },
      },
      y: {
        // min: 0,
        // max: 0,
        title: {
          display: true,
          text: '',
        },
      },
    },
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
        title: {
          display: false,
          text: '',
          padding: 10,
        },
      },
      datalabels: {
        display: false,
      },
      tooltip: {
        bodyFont: {
          size: 13,
        },
        boxPadding: 8,
        padding: 8,
        bodySpacing: 6,
        callbacks: {
          label(context: TooltipItem<'bar'>): string {
            if (context.raw !== null && typeof context.raw === 'number') {
              const value = context?.raw ?? 0;
              const digit = value > 100 ? 0 : 3;
              return `${context.dataset.label}: ${toFixedNumber(String(value), digit)}`;
            }
            if (
              context.raw !== null &&
              typeof context.raw === 'object' &&
              Array.isArray(context.raw)
            ) {
              const value = context?.raw?.[1] ?? 0;
              const digit = value > 100 ? 0 : 3;
              return `${context.dataset.label}: ${toFixedNumber(String(value), digit)}`;
            }
            return '';
          },
        },
      },
    },
  };

  return merge(defaultOptions, options) as ChartOptions<'bar'>;
}
