<template>
  <!-- BODY -->
  <q-page class="full-height full-width q-pa-md relative">
    <template v-if="!loadingStore.isLoading && !error">
      <div class="row">
        <!-- BUILDER -->
        <div class="col-6 q-px-md">
          <span class="font-size-12 font-weight-500 text-tertiary"
            >Моковые данные</span
          >
          <ChartPlaygroundMockDataset
            v-model="dataMock"
            class="q-mb-md"
            :disabled="dataUrl.length ? true : undefined"
          />

          <span class="font-size-12 font-weight-500 text-tertiary"
            >Получить данные с бекенда</span
          >
          <q-input
            v-model="url"
            outlined
            dense
            color="tertiary"
            class="q-mb-md width-300"
            label="API URL"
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
        <div class="col-6">
          <ChartPlaygroundView
            v-if="isChartShow"
            :data
            :options
            :type="chartType"
          />
        </div>
      </div>
    </template>
    <ErrorData v-if="!loadingStore.isLoading && error" :error="error" />

    <!-- результат структура
    <pre>
      url: {{ url }}
      chartType : {{ chartType }}
      options: {{ customizeChartOptions }}
      settings: {{ datasetSettings }}
    </pre> -->

    <!-- HEADER -->
    <TeleportTarget to="#header-center">
      <DashboardHeader />
    </TeleportTarget>
  </q-page>
</template>

<script setup lang="ts">
import { useStore } from 'src/stores/useStore';
import { computed, ref, nextTick, watch } from 'vue';
import { getChartOptions } from 'src/modules/chartPlayground/helpers/getChartOptions';
import { convertChartData } from 'src/modules/chartPlayground/helpers/convertChartData';
import { ChartData } from 'chart.js';
import { validateChartSchema } from 'src/modules/chartPlayground/helpers/validateChartSchema';
import {
  CustomizeChartData,
  CustomizeChartOptions,
  CustomizeChartType,
  DatasetSettings,
} from '../types';
import { useCustomChartQuery } from '../composables/useCustomChartQuery';
import { fetchChartData } from '../api';

const { loadingStore } = useStore();
const error = ref<null | unknown>(null);
const schemaError = ref<string>('');

const isSubmitting = ref(false);
const isChartShow = ref(false);
const chartType = ref<CustomizeChartType>('doughnut');
const dataMock = ref<CustomizeChartData[]>([]);
const dataUrl = ref<CustomizeChartData[]>([]);
const texturl = '/api/v1/funded_passage';
const url = ref<string>(texturl);
const dataRaw = computed(() =>
  dataUrl.value?.length ? dataUrl.value : dataMock.value,
);
const datasetSettings = ref<DatasetSettings[]>([]);
const { query } = useCustomChartQuery();

const customizeChartOptions = ref<CustomizeChartOptions>({
  stack: false,
  yR: false,
  indexY: false,
  formatLabel: 'text',
  transparent: false,
  total: true,
  lineLabels: '{label}: {value}',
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
    isChartShow.value = true;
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

watch(customizeChartOptions.value, refresh);
watch(data, refresh);
</script>

<style scoped lang="scss"></style>
