import {
  getDefaultOptions,
  getDefaultDatasetBar,
  getDefaultDatasetLine,
  useDataset,
  useChartOptions,
  ChartDataBar,
} from 'src/components/dashboards/common/commonBarChartHelper';

import { NpvFcfItem } from 'src/api/npvFcf/models';

interface INpvDataMapped {
  [key: string]: NpvFcfItem[];
}

const { getLabelColor } = useDataset();

const { generateLabelsPointStyle } = useChartOptions();

export const getLabels = (data: NpvFcfItem[]) => {
  const array = data.map(({ date }) => date);
  const unique = [...new Set(array)];

  return unique;
};

export const getDateset = (data: NpvFcfItem[]) =>
  data.map(({ value }) => value);
export const getDataMapped = (data: NpvFcfItem[], title: string) => {
  const result: INpvDataMapped = {};

  data.forEach((item: NpvFcfItem) => {
    const categoryName = item.category.category_name;

    if (categoryName.startsWith(title) === false) {
      return;
    }

    if (!result[categoryName]) {
      result[categoryName] = [item];
    }

    if (result[categoryName]) {
      result[categoryName] = [...result[categoryName], item];
    }
  });

  return result;
};

export const getOptions = (data: ChartDataBar) =>
  getDefaultOptions({
    scales: {
      yR: {
        position: 'right',
      },
    },
    plugins: {
      legend: {
        labels: {
          ...generateLabelsPointStyle(data),
        },
      },
    },
  });

export const getNpvApprovedData = (data: NpvFcfItem[]) =>
  getDataMapped(data, 'NPV');

export const getFcfApprovedData = (data: NpvFcfItem[]) =>
  getDataMapped(data, 'FCF');

export const getAccumData = (data: NpvFcfItem[]) =>
  getDataMapped(data, 'Накоп');

export const getApprovedDatasets = (data: INpvDataMapped) =>
  Object.keys(data).map((key: string, index: number) =>
    getDefaultDatasetBar(getLabelColor(index), {
      label: key,
      data: getDateset(data[key]),
    }),
  );

export const getAccumDatasets = (data: INpvDataMapped, startIndex = 0) =>
  Object.keys(data).map((key: string, index: number) =>
    getDefaultDatasetLine(getLabelColor(index + startIndex), {
      label: key,
      data: getDateset(data[key]),
      yAxisID: 'yR',
    }),
  );
