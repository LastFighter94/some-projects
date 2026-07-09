<template>
  <div class="row full-height">
    <!-- BUILDER -->
    <div class="col-6 q-px-md q-pb-md full-height overflow-y-auto">
      <span class="font-size-12 font-weight-500 text-tertiary"
        >Получить данные с бекенда</span
      >
      <q-input
        v-model="url"
        outlined
        dense
        color="tertiary"
        class="width-300"
        :error="!!schemaError"
        :error-message="schemaError"
        :loading="isSubmitting"
        clearable
        @clear="dataUrl = []"
      >
        <template v-slot:append>
          <q-icon
            v-if="!isSubmitting"
            name="refresh"
            class="cursor-pointer"
            color="tertiary"
            @click="fetchUrlData"
          />
        </template>
      </q-input>
      <ChartPlaygroundBuilder
        v-if="chartType"
        :data="dataRaw"
        v-model:chart-type="chartType"
        v-model:options="customizeChartOptions"
        v-model:settings="datasetSettings"
      />
    </div>

    <!-- VIEW -->
    <div class="col-6 full-height">
      <ChartPlaygroundView
        v-if="isChartShow && chartType"
        :data
        :options
        :type="chartType"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, nextTick, watch, onMounted } from 'vue';
import { getChartOptions } from 'src/modules/chartPlayground/helpers/getChartOptions';
import { convertChartData } from 'src/modules/chartPlayground/helpers/convertChartData';
import { ChartData } from 'chart.js';
import { validateChartSchema } from 'src/modules/chartPlayground/helpers/validateChartSchema';

import {
  TCustomizeChart,
  CustomizeChartData,
  CustomizeChartOptions,
  CustomizeChartType,
  DatasetSettings,
} from './types';
import { useCustomChartQuery } from './composables/useCustomChartQuery';
import { fetchChartData } from './api';

const emit = defineEmits(['update:model-value']);

const props = defineProps<{
  modelValue: TCustomizeChart | null;
}>();

const schemaError = ref<string>('');

const isSubmitting = ref(false);
const isChartShow = ref(false);
const chartType = ref<CustomizeChartType>();
const dataUrl = ref<CustomizeChartData[]>([]);

const url = ref<string>('/api/v1/atp/atp_status');
const dataRaw = computed(() => (dataUrl.value?.length ? dataUrl.value : []));
const datasetSettings = ref<DatasetSettings[]>([]);
const { query } = useCustomChartQuery();

const customizeChartOptions = ref<CustomizeChartOptions>({
  stack: false,
  yR: false,
  indexY: false,
  formatLabel: 'text',
  transparent: false,
  total: false,
  lineLabels: '',
});

const options = computed(() => {
  const chartOptions = getChartOptions(
    customizeChartOptions.value,
    chartType.value,
  );
  chartOptions.animation = false;
  return chartOptions;
});

const data = computed<ChartData>(() =>
  convertChartData(
    dataRaw.value,
    datasetSettings.value,
    customizeChartOptions.value,
  ),
);

const refresh = () => {
  isChartShow.value = false;
  nextTick(() => {
    emit('update:model-value', {
      url: url.value,
      type: chartType.value,
      settings: datasetSettings.value,
      options: customizeChartOptions.value,
    });

    nextTick(() => {
      isChartShow.value = true;
    });
  });
};

const fetchUrlData = async () => {
  if (!url.value) {
    dataUrl.value = [];
    return;
  }

  try {
    isSubmitting.value = true;
    schemaError.value = '';

    const chartData = await fetchChartData(url.value, query.value);
    const { ok, error: schemaErr } = validateChartSchema(chartData);
    if (!ok) {
      schemaError.value = schemaErr ?? 'Ошибка валидации данных';
      console.warn(schemaErr);
      return;
    }
    dataUrl.value = chartData.data;
  } catch (err) {
    console.error(err);
  } finally {
    isSubmitting.value = false;
  }
};

onMounted(() => {
  if (props.modelValue) {
    url.value = props.modelValue?.url ?? '';
    if (url.value?.startsWith('/api')) {
      fetchUrlData();
    }
    chartType.value = props.modelValue?.type || 'bar';
    datasetSettings.value = props.modelValue?.settings ?? [];
    customizeChartOptions.value = props.modelValue?.options;
  } else {
    chartType.value = 'bar';
    datasetSettings.value = [];
  }
});

watch(customizeChartOptions.value, refresh);
watch(data, refresh);
</script>

<style scoped lang="scss">
.overflow-y-auto {
  overflow-y: auto;
}
</style>
