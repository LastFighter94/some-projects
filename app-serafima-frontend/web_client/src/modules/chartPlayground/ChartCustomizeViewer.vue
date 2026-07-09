<template>
  <GridLoader v-if="isLoading" />
  <ErrorData v-if="!isLoading && error" :error="error" />
  <template v-if="!isLoading && !error && payload?.url">
    <CustomizeChart v-if="data && options && type" :data :options :type />
  </template>
  <template v-if="!payload?.url">
    <div
      class="text-h3 text-weight-medium flex flex-center full-height text-secondary text-center"
    >
      В разработке
    </div>
  </template>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { ChartData } from 'chart.js';
import type { TCustomizeChart } from 'src/modules/chartPlayground';
import { fetchChartData } from 'src/modules/chartPlayground/api';
import { useCustomChartQuery } from 'src/modules/chartPlayground/composables/useCustomChartQuery';
import { convertChartData } from 'src/modules/chartPlayground/helpers/convertChartData';
import { getChartOptions } from 'src/modules/chartPlayground/helpers/getChartOptions';
import { CustomizeChartData } from 'src/modules/chartPlayground/types';

const props = defineProps<{
  payload?: TCustomizeChart;
}>();

const dataRaw = ref<CustomizeChartData[]>([]);

const { query } = useCustomChartQuery();

const type = computed(() => props.payload?.type);

const isLoading = ref(false);
const error = ref();

const data = computed<ChartData | null>(() =>
  props.payload?.options && props.payload?.settings
    ? convertChartData(
        dataRaw.value,
        props.payload.settings,
        props.payload.options,
      )
    : null,
);
const options = computed(() => {
  const chartOptions =
    props.payload?.options &&
    getChartOptions(props.payload.options, type.value);

  return chartOptions;
});

const fetchUrlData = async () => {
  if (!props.payload?.url) {
    return;
  }

  isLoading.value = true;

  try {
    const chartData = await fetchChartData(
      props.payload?.url ?? '',
      query.value,
    );
    dataRaw.value = chartData.data;
  } catch (err) {
    console.error(err);
    error.value = err;
  } finally {
    isLoading.value = false;
  }
};

onMounted(async () => {
  await fetchUrlData();
});

watch(query, fetchUrlData, { deep: true });
</script>

<style scoped lang="scss">
.chart-container {
  width: 100%;
  height: 400px;

  position: relative;
}
</style>
