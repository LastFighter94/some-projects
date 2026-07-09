<template>
  <q-card class="dataset-card">
    <q-card-section class="q-pt-sm q-pb-xs q-px-md text-secondary font-size-16">
      <span>{{ dataset.label }}</span>
    </q-card-section>
    <q-card-section class="q-pt-sm">
      <div v-if="parentChartType === 'mixed'" class="q-mb-md">
        <q-btn-group outline>
          <q-btn
            v-for="thisType in ['bar', 'line'] as CustomizeChartType[]"
            :key="thisType"
            :outline="dataset.type !== thisType"
            :label="thisType"
            color="tertiary"
            class="q-px-md font-size-12"
            dense
            @click="dataset.type = thisType"
          />
        </q-btn-group>
      </div>
      <ChartBuilderDatasetLine
        v-if="dataset.type === 'line'"
        v-model:dataset="dataset"
      />
      <ChartBuilderDatasetBar
        v-if="dataset.type === 'bar'"
        v-model:dataset="dataset"
      />
      <ChartBuilderDatasetDoughnut
        v-if="dataset.type === 'doughnut'"
        v-model:dataset="dataset"
      />
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import {
  CustomizeChartType,
  DatasetSettings,
} from 'src/modules/chartPlayground/types';

const props = defineProps<{
  dataset: DatasetSettings;
  parentChartType: CustomizeChartType;
}>();

const emit = defineEmits(['update:dataset']);

const dataset = computed({
  get: () => props.dataset,
  set: (value) => emit('update:dataset', value),
});
</script>

<style scoped lang="scss">
.dataset-card {
  width: 300px;
}
</style>
