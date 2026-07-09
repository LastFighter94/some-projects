<template>
  <CommonBarChart :data="data" :options="options" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { RelativeStructureNew } from 'src/api/gpun/models';
import {
  getDefaultDatasetBar,
  getDefaultOptions,
  ChartDataBar,
  useDataset,
  useChartOptions,
} from 'src/components/dashboards/common/commonBarChartHelper';
import {
  getLabels,
  getDateset,
  getCategories,
} from 'src/components/dashboards/common/gpunChartDataHandler';

const props = defineProps<{
  chartData: RelativeStructureNew[];
}>();

const { getLabelColor } = useDataset();
const { generateLabelsPointStyle } = useChartOptions();

const data = computed(() => {
  const category = getCategories(props.chartData);
  const datasets = category.map((item, idx) =>
    getDefaultDatasetBar(getLabelColor(idx), {
      label: item.category_name?.replace('_уд', ''),
      data: getDateset(props.chartData, item.id),
      borderSkipped: true,
      stack: 'stack',
    }),
  );

  return {
    labels: getLabels(props.chartData),
    datasets,
  } as ChartDataBar;
});

const options = computed(() =>
  getDefaultOptions({
    indexAxis: 'y',
    interaction: {
      mode: 'index',
      axis: 'y',
      intersect: false,
    },
    scales: {
      x: {
        title: {
          display: false,
        },
      },
      y: {
        title: {
          display: false,
        },
      },
    },
    plugins: {
      legend: {
        labels: {
          ...generateLabelsPointStyle(data.value),
        },
      },
    },
  }),
);
</script>
