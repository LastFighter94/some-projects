<template>
  <div>
    <div class="q-gutter-sm">
      <q-radio v-model="dataset.yAxis" val="y" label="Ось слева" />
      <q-radio v-model="dataset.yAxis" val="yR" label="Ось справа" />
    </div>
    <div class="q-pb-sm">
      <span>Порядок отображения ({{ dataset.order }})</span>
      <q-slider
        v-model="dataset.order"
        :min="0"
        :max="10"
        color="tertiary"
        class="q-px-md"
      />
    </div>
    <div class="q-py-sm">
      <q-select
        v-model="dataset.stack"
        outlined
        dense
        clearable
        label="Группировка"
        :options="stackOptions"
      />
    </div>
    <div class="q-pb-sm">
      <q-select
        v-model="dataset.color"
        emit-value
        map-options
        options-dense
        outlined
        dense
        label="Цвет"
        clearable
        :options="colorOptions"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { DatasetSettings } from 'src/modules/chartPlayground/types';

import { chartLabelColors } from 'src/common/library/colors';

const props = defineProps<{
  dataset: DatasetSettings;
}>();

const emit = defineEmits(['update:dataset']);

const dataset = computed({
  get: () => props.dataset,
  set: (value) => emit('update:dataset', value),
});

const colorOptions = computed(() => {
  const result: unknown[] = Object.keys(chartLabelColors).map((key) => ({
    label: key,
    value: chartLabelColors[key as keyof typeof chartLabelColors],
  }));

  result.unshift({ label: '+/- зеленый/красный', value: 'RedGreen' });

  return result;
});

const stackOptions = computed(() =>
  [...Array(4).keys()].map((key) => `group-${key + 1}`),
);
</script>

<style scoped lang="scss"></style>
