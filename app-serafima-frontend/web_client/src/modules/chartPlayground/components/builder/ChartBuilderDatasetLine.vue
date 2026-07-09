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
    <div class="q-pb-sm">
      <q-checkbox
        :model-value="!!dataset.tension"
        color="tertiary"
        label="Сглаживание линии"
        @update:model-value="(enable) => (dataset.tension = enable ? 0.4 : 0)"
      />
    </div>
    <div class="q-pb-sm">
      <q-checkbox
        v-model="dataset.spanGaps"
        color="tertiary"
        label="Заполнять пустоты"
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

const colorOptions = computed(() =>
  Object.keys(chartLabelColors).map((key) => ({
    label: key,
    value: chartLabelColors[key as keyof typeof chartLabelColors],
  })),
);
</script>

<style scoped lang="scss"></style>
