import merge from 'lodash.merge';
import cloneDeep from 'lodash.clonedeep';
import { ChartOptions } from 'chart.js';
import { defaultOptions } from 'src/modules/chartPlayground/options/chartOptionsDefault';
import {
  CustomizeChartOptions,
  CustomizeChartType,
} from 'src/modules/chartPlayground/types';
// Options
import stack from 'src/modules/chartPlayground/options/chartOptionsStackX';
import yR from 'src/modules/chartPlayground/options/chartOptionsYr';
import indexY from 'src/modules/chartPlayground/options/chartOptionsIndexY';
import centerTextPlugin from 'src/modules/chartPlayground/options/chartOptionsCenterTextPlugin';
import labelLinesPlugin from 'src/modules/chartPlayground/options/chartOptionsLabelLinesPlugin';

function getCustomizeOptions(customizeOptions: CustomizeChartOptions) {
  let result = {};

  if (customizeOptions.stack) {
    result = merge(result, cloneDeep(stack));
  }

  if (customizeOptions.yR) {
    result = merge(result, cloneDeep(yR));
  }

  if (customizeOptions.indexY) {
    result = merge(result, cloneDeep(indexY));
  }

  if (customizeOptions.total) {
    result = merge(result, cloneDeep(centerTextPlugin));
  }

  if (customizeOptions.lineLabels) {
    const plugin = cloneDeep(labelLinesPlugin);
    plugin.plugins.labelLinesPlugin.view = customizeOptions.lineLabels;

    result = merge(result, plugin);
  }

  return result;
}

function getSpecificDefaultOptions(type: CustomizeChartType) {
  const cloneDefault = cloneDeep(defaultOptions) as ChartOptions;

  if (type === 'doughnut') {
    cloneDefault.scales = {};
  }

  return cloneDefault;
}

export function getChartOptions(
  customizeOptions: CustomizeChartOptions,
  type: CustomizeChartType = 'bar',
) {
  const customize = getCustomizeOptions(customizeOptions);
  const cloneDefault = getSpecificDefaultOptions(type);

  const resultOptions = merge(cloneDefault, customize);
  return resultOptions as ChartOptions;
}
