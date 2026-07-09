import { getElementAtEvent } from 'vue-chartjs';
import { Chart as ChartJS } from 'chart.js';
import { hexToRgba } from 'src/common/hexToRgba';
import { chartLabelColors } from 'src/common/library/colors';

export const useDataset = () => {
  const getLabelColor = (index: number, alpha = 1) => {
    const colorSet = Object.values(chartLabelColors);
    const color = colorSet[index];

    if (color) {
      return alpha === 1 ? color : hexToRgba(color, alpha);
    }

    const loopIndex = index % colorSet.length;
    const loopColor = colorSet[loopIndex];

    return alpha === 1 ? loopColor : hexToRgba(loopColor, alpha);
  };

  const getDatasetKeyByEvent = (
    event: MouseEvent,
    chart: ChartJS,
    datasets: Array<object>,
  ): string => {
    if (!chart) {
      return '';
    }

    const el = getElementAtEvent(chart, event)?.[0];

    const idx = el?.datasetIndex ?? 0;
    const dataset = datasets[idx];
    const key = 'key' in dataset ? dataset.key : '';

    return String(key);
  };

  return {
    getLabelColor,
    getDatasetKeyByEvent,
  };
};
