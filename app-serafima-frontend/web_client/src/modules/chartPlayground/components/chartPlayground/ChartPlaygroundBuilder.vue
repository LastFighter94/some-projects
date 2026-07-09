<template>
  <div>
    <!-- тип графика -->
    <div class="q-mb-md">
      <q-btn-group outline>
        <q-btn
          v-for="commonType in customizeChartType"
          :key="commonType"
          :outline="chartTypeValue !== commonType"
          :label="commonType"
          color="tertiary"
          class="q-px-md font-size-12"
          dense
          @click="chartTypeValue = commonType"
        />
      </q-btn-group>
    </div>

    <!-- Настройка опций -->
    <div class="q-mb-md">
      <ChartBuilderOptions
        v-model:options="optionsValue"
        :parentChartType="chartType"
      />
    </div>

    <!-- настройка датасетов -->
    <div class="flex q-gutter-lg">
      <ChartBuilderDatasetWrapper
        v-for="(dataset, idx) in datasetSettings"
        :key="dataset.key"
        v-model:dataset="datasetSettings[idx]"
        :parentChartType="chartType"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import pick from 'lodash.pick';
import { computed, ref, watch } from 'vue';
import {
  CustomizeChartData,
  CustomizeChartType,
  DatasetSettings,
  customizeChartType,
  CustomizeChartOptions,
} from 'src/modules/chartPlayground/types';

const emit = defineEmits([
  'update:chartType',
  'update:options',
  'update:settings',
]);

const props = defineProps<{
  data: CustomizeChartData[];
  chartType: CustomizeChartType;
  options: CustomizeChartOptions;
  settings: DatasetSettings[];
}>();

const datasetSettings = ref<DatasetSettings[]>([]);

const chartTypeValue = computed({
  get: () => props.chartType,
  set: (value) => emit('update:chartType', value),
});

const optionsValue = computed({
  get: () => props.options,
  set: (value) => emit('update:options', value),
});

const dataRaw = computed(() => props.data);

const watcher = computed(() => [dataRaw.value, chartTypeValue.value]);

watch(
  watcher,
  () => {
    datasetSettings.value = dataRaw.value.map((item, idx) => {
      const current = props.settings?.find((i) => i.key === item.dataset) ?? {};
      let currentByType: Partial<DatasetSettings>;
      // Сохраняемые ключи настройки датасета в зависимости от типа
      const sharedProps = ['yAxis', 'order', 'tension', 'color'] as const;
      if (chartTypeValue.value === 'line') {
        currentByType = pick(current, [...sharedProps, 'spanGaps']);
      } else if (chartTypeValue.value === 'bar') {
        currentByType = pick(current, [...sharedProps, 'stack']);
      } else if (chartTypeValue.value === 'mixed') {
        currentByType = pick(current, [
          ...sharedProps,
          'type',
          'stack',
          'spanGaps',
        ]);
        currentByType.type = ['bar', 'line'].includes(currentByType.type ?? '')
          ? currentByType.type
          : 'bar';
      } else if (chartTypeValue.value === 'doughnut') {
        currentByType = pick(current, ['order', 'color', 'tension']);
      } else {
        currentByType = pick(current, sharedProps);
      }

      return {
        key: item.dataset,
        label: item.dataset,
        type: chartTypeValue.value === 'mixed' ? 'bar' : chartTypeValue.value,
        yAxis: 'y',
        order: idx + 1,
        spanGaps: false,
        stack: null,
        tension: 0.0,
        ...currentByType,
      };
    });
  },
  { immediate: true },
);

watch(
  datasetSettings,
  (value) => {
    emit('update:settings', value);
    optionsValue.value.yR = value.some((item) => item.yAxis === 'yR');
    optionsValue.value.stack = value.some((item) => !!item.stack);
  },
  { deep: true },
);
</script>

<style scoped lang="scss"></style>
