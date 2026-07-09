<template>
  <CommonBarChart :data="data" :options="options" />
</template>

<script setup lang="ts">
import { toFixedNumber } from 'src/common/formatNumber';
import { computed } from 'vue';
import { CapexStructureNew } from 'src/api/gpun/models';
import {
  getDefaultDatasetBar,
  getDefaultOptions,
  ChartDataBar,
  useDataset,
} from 'src/components/dashboards/common/commonBarChartHelper';
import { TooltipItem } from 'chart.js';

const props = defineProps<{
  chartData: CapexStructureNew[];
}>();

const { getLabelColor } = useDataset();

const getTooltipData = (categoryName: string) => {
  const tooltipData = props.chartData
    .filter((item) => item.date !== null)
    .filter((item) => item.category.category_name === categoryName)
    .map((item) => ({
      year: item.date,
      value: item.value,
      category: item.category.category_name,
    }))
    .sort((a, b) => parseInt(a.year, 10) - parseInt(b.year, 10));

  return tooltipData;
};

const data = computed(() => {
  const chartData = props.chartData.filter((item) => item.date === null);

  const labels = chartData.map((item) => item.category.category_name);

  const dataValues1: Array<[number, number]> = chartData.map((item) => [
    item.start_value,
    item.end_value,
  ]);

  const datasets = [
    getDefaultDatasetBar(getLabelColor(0), {
      label: 'Значение',
      data: dataValues1,
      borderSkipped: true,
      stack: 'stack',
    }),
  ];

  return {
    labels,
    datasets,
  } as ChartDataBar;
});

const options = computed(() =>
  getDefaultOptions({
    scales: {
      y: {
        title: {
          display: true,
          text: 'млн руб',
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label(context: TooltipItem<'bar'>): string[] {
            if (
              context.raw !== null &&
              typeof context.raw === 'object' &&
              Array.isArray(context.raw)
            ) {
              const value = context?.raw?.[1] ?? 0;
              const digit = value > 100 ? 0 : 3;
              const valueByYear = getTooltipData(context.label ?? '');
              const result: string[] = [];
              if (value) {
                result.push(
                  `${context.dataset.label}: ${toFixedNumber(String(value), digit)}`,
                );

                valueByYear.forEach((item) => {
                  result.push(`${item.year}: ${item.value}`);
                });
              }

              return result;
            }
            return [];
          },
        },
      },
    },
  }),
);
</script>
