import { TooltipItem } from 'chart.js';
import { Context } from 'chartjs-plugin-datalabels';
import { toFixedNumber } from 'src/common/formatNumber';
import { chartLabelColors } from 'src/common/library/colors';
import {
  FactorAnalysis,
  FactorAnalysisExtended,
} from 'src/api/factorAnalysis/models';

type DatasetArray = Array<[number, number]>;

export const getLabels = (data: FactorAnalysisExtended[]) =>
  data?.map((item) => item.shortMetricTick);

export const getDateset = (data: FactorAnalysis[]): DatasetArray =>
  data.reduce((accum: DatasetArray, item: FactorAnalysis, index) => {
    const { calculation_result: valueSum } = item;

    if (index === 0 || index === data.length - 1) {
      return [...accum, [0, valueSum]];
    }

    const prevValue = accum[index - 1][1];

    return [...accum, [prevValue, prevValue + valueSum]];
  }, []);

export const getBackgroundColors = (data: FactorAnalysis[]): Array<string> =>
  data?.map(({ calculation_result: calculationResult }, index) => {
    if (index === data.length - 1) {
      return chartLabelColors.chartBlack;
    }

    if (index === 0) return chartLabelColors.chartGreen;

    return calculationResult > 0
      ? chartLabelColors.chartGreen
      : chartLabelColors.chartRed;
  });

export const getFormattedLabel = (
  context: TooltipItem<'bar'> | Context,
  data: FactorAnalysis[],
): string => {
  const { dataIndex } = context;
  const value = data[dataIndex]?.calculation_result || 0;
  const digit = value > 100 ? 0 : 3;

  return String(toFixedNumber(String(value), digit));
};
