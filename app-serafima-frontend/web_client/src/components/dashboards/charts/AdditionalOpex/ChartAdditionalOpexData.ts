import { TooltipItem } from 'chart.js';
import { Context } from 'chartjs-plugin-datalabels';
import { toFixedNumber } from 'src/common/formatNumber';
import { AdditionalOpex } from 'src/api/opex/models';
import { chartLabelColors } from 'src/common/library/colors';

export type TKeys = 'category' | 'comment' | 'value_sum';
type DatasetArray = Array<[number, number]>;

export const getLabels = (data: AdditionalOpex[]) =>
  data?.map((item) => item.category);

export const getDateset = (data: AdditionalOpex[]): DatasetArray => {
  const result: DatasetArray = data.reduce(
    (accum: DatasetArray, item: AdditionalOpex, index) => {
      const { value_sum: valueSum } = item;

      if (index === 0 || index === data.length - 1) {
        return [...accum, [0, valueSum]];
      }

      const prevValue = accum[index - 1][1];

      return [...accum, [prevValue, prevValue + valueSum]];
    },
    [],
  );

  return result;
};

export const getBackgroundColors = (data: AdditionalOpex[]): Array<string> =>
  data?.map(({ value_sum: valueSum }, index) => {
    if (index === 0 || index === data.length - 1) {
      return chartLabelColors.chartBlack;
    }

    return valueSum > 0
      ? chartLabelColors.chartGreen
      : chartLabelColors.chartRed;
  });

export const getFormattedLabel = (
  context: TooltipItem<'bar'> | Context,
  data: AdditionalOpex[],
): string => {
  const { dataIndex } = context;
  const value = data[dataIndex]?.value_sum || 0;
  const digit = value > 100 ? 0 : 3;

  return String(toFixedNumber(String(value), digit));
};
