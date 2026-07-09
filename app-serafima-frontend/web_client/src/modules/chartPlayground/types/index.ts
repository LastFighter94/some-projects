export interface CustomizeChartData {
  dataset: string;
  label: string;
  data: Array<{
    value: number | [number, number] | null;
    axis: string;
  }>;
}
export interface CustomizeChartSchema {
  data: CustomizeChartData[];
}

export const customizeChartType = {
  bar: 'bar',
  line: 'line',
  mixed: 'mixed',
  doughnut: 'doughnut',
} as const;

export type CustomizeChartType =
  (typeof customizeChartType)[keyof typeof customizeChartType];

export interface DatasetSettings {
  key: string;
  label: string;
  type: CustomizeChartType;
  yAxis: 'y' | 'yR';
  order: number;
  spanGaps: boolean; // line
  tension?: number; // line
  stack?: string | null; // bar
  color?: string;
}

export interface CustomizeChartOptions {
  stack: boolean;
  yR: boolean;
  indexY: boolean;
  formatLabel: 'text' | 'month' | 'day';
  transparent: boolean;
  total: boolean; // for doughnut
  lineLabels: string; // for doughnut
}

export interface TCustomizeChart {
  url: string;
  type: CustomizeChartType;
  settings: DatasetSettings[];
  options: CustomizeChartOptions;
}
