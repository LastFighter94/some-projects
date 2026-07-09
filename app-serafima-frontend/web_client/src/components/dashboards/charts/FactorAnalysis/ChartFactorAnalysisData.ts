import { TooltipItem } from 'chart.js';
import { Context } from 'chartjs-plugin-datalabels';
import { toFixedNumber } from 'src/common/formatNumber';
import { FactorAnalysisGasProduction } from 'src/api/factorAnalysis/models';
import { chartLabelColors } from 'src/common/library/colors';

export type TKeys = 'category' | 'comment' | 'value_sum';
type DatasetArray = Array<[number, number]>;

export const getLabels = (data: FactorAnalysisGasProduction[]) =>
  data?.map((item) => item.category);

export const getDateset = (
  data: FactorAnalysisGasProduction[],
): DatasetArray => {
  const result: DatasetArray = data.reduce(
    (accum: DatasetArray, item: FactorAnalysisGasProduction, index) => {
      const { value } = item;

      if (index === 0 || index === data.length - 1) {
        return [...accum, [0, value]];
      }

      const prevValue = accum[index - 1][1];

      return [...accum, [prevValue, prevValue + value]];
    },
    [],
  );

  return result;
};

export const getBackgroundColors = (
  data: FactorAnalysisGasProduction[],
): Array<string> =>
  data?.map(({ value }, index) => {
    if (index === 0 || index === data.length - 1) {
      return chartLabelColors.chartBlack;
    }

    return value > 0 ? chartLabelColors.chartGreen : chartLabelColors.chartRed;
  });

export const getFormattedLabel = (
  context: TooltipItem<'bar'> | Context,
  data: FactorAnalysisGasProduction[],
): string => {
  const { dataIndex } = context;
  const value = data[dataIndex]?.value || 0;
  const digit = value > 100 ? 0 : 3;

  return String(toFixedNumber(String(value), digit));
};
