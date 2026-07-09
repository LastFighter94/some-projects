import { ChartData } from 'chart.js';

type ChartDataBar = ChartData<'bar'>;
type ChartDataLine = ChartData<'line', (number | null)[], unknown>;

type Dataset = ChartDataBar | ChartDataLine;

export const useChartOptions = () => {
  const generateLabelsPointStyle = (data: Dataset) => ({
    usePointStyle: true,
    pointStyleWidth: 40,
    padding: 16,
    generateLabels: () => {
      const datasets = [...data.datasets];
      const filtered = datasets.filter((item) => Boolean(item.label));

      const result = filtered.map((item) => {
        if (item.type === 'line') {
          return {
            text: item.label,
            pointStyle: 'line',
            lineWidth: item.borderWidth || 2,
            lineDash: item.borderDash || [],
            strokeStyle: item.borderColor,
            fillStyle: item.backgroundColor,
          };
        }

        return {
          text: item.label,
          pointStyle: 'rect',
          lineWidth: item.borderWidth || 1,
          strokeStyle: item.borderColor,
          fillStyle: item.backgroundColor,
        };
      });

      return result;
    },
  });

  return {
    generateLabelsPointStyle,
  };
};
