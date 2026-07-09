<template>
  <Doughnut
    v-if="doughnutData && doughnutOptions && chartType === 'doughnut'"
    :data="doughnutData"
    :options="doughnutOptions"
  />
  {{ hiddenIndex }}
</template>

<script setup lang="ts">
import cloneDeep from 'lodash.clonedeep';
import { computed, onMounted, ref, nextTick } from 'vue';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ArcElement,
  ChartOptions,
  ChartData,
  ChartType,
  ChartEvent,
  LegendItem,
  LegendElement,
  ChartTypeRegistry,
  TooltipItem,
} from 'chart.js';
import { Doughnut } from 'vue-chartjs';
import annotationPlugin from 'chartjs-plugin-annotation';
import { centerTextPlugin } from 'src/modules/customizeChart/plugins/doughnut/centerTextPlugin';
import { labelLinesPlugin } from 'src/modules/customizeChart/plugins/doughnut/labelLinesPlugin';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  annotationPlugin,
  centerTextPlugin,
  labelLinesPlugin,
);

const props = defineProps<{
  data: ChartData;
  options: ChartOptions;
  chartType: ChartType;
}>();

const hiddenIndex = ref<number[]>([]);

const originalData = ref(cloneDeep(props.data));

const handleLegendClick = (
  _e: ChartEvent,
  legendItem: LegendItem,
  legend: LegendElement<keyof ChartTypeRegistry>,
) => {
  const index = legendItem.index as number;
  const { chart } = legend;

  chart.toggleDataVisibility(index);

  chart.update();

  nextTick(() => {
    hiddenIndex.value =
      legend?.legendItems
        ?.filter((item) => item.hidden)
        ?.filter((item) => typeof item.index === 'number')
        ?.map((item) => item.index as number) ?? [];
  });
};

const doughnutData = computed(() => props.data as ChartData<'doughnut'>);

const doughnutOptions = computed(() => {
  const options = cloneDeep(props.options);
  if (options.plugins?.legend) {
    options.plugins.legend.onClick = handleLegendClick;
  }

  if (options.plugins?.tooltip) {
    options.plugins.tooltip.filter = (tooltipItem: TooltipItem<'doughnut'>) => {
      const index = tooltipItem.dataIndex;
      // Не выводим тултип последнего элемента
      if (tooltipItem.dataset.data.length - 1 <= hiddenIndex.value.length) {
        return false;
      }

      return !hiddenIndex.value.includes(index);
    };
  }
  return options as ChartOptions<'doughnut'>;
});

onMounted(() => {
  originalData.value = cloneDeep(props.data);
});
</script>
