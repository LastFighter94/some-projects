<template>
  <div>
    <div class="q-pb-sm">
      <q-checkbox
        :modelValue="!!optionsValue.transparent"
        color="tertiary"
        label="Использовать прозрачность"
        @update:modelValue="
          optionsValue.transparent = !optionsValue.transparent
        "
      />
    </div>

    <div class="q-pb-sm">
      <q-checkbox
        :modelValue="!!optionsValue.indexY"
        color="tertiary"
        label="Горизонтальные бары"
        @update:modelValue="optionsValue.indexY = !optionsValue.indexY"
      />
    </div>
    <div class="q-pb-sm">
      <q-select
        v-model="optionsValue.formatLabel"
        emit-value
        map-options
        outlined
        dense
        class="width-300"
        label="Формат лейблов"
        label-color="tertiary"
        :options="labelFormatOptions"
      />
    </div>
    <div v-if="parentChartType === 'doughnut'" class="q-pb-sm">
      <q-checkbox
        :modelValue="!!optionsValue.total"
        color="tertiary"
        label="Отображать итоги"
        @update:modelValue="optionsValue.total = !optionsValue.total"
      />
    </div>
    <div v-if="parentChartType === 'doughnut'" class="q-pb-sm">
      <q-select
        v-model="optionsValue.lineLabels"
        emit-value
        map-options
        outlined
        dense
        class="width-300"
        label="Формат лейблов-сносок"
        label-color="tertiary"
        :options="linelabelFormatOptions"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import {
  CustomizeChartType,
  // DatasetSettings,
  CustomizeChartOptions,
} from 'src/modules/chartPlayground/types';

const props = defineProps<{
  options: CustomizeChartOptions;
  parentChartType: CustomizeChartType;
}>();

const emit = defineEmits(['update:options']);

const optionsValue = computed({
  get: () => props.options,
  set: (value) => emit('update:options', value),
});

const labelFormatOptions = computed(() => [
  { label: 'Текст', value: 'text' },
  { label: 'Дата - Месяц', value: 'month' },
  { label: 'Дата - Дни', value: 'day' },
  { label: 'Дата - Год', value: 'year' },
]);

const linelabelFormatOptions = computed(() => [
  { label: 'Нет', value: '' },
  { label: 'Полный', value: '{label}: {value} ({percentage}%)' },
  { label: 'Лейбл и значение', value: '{label}: {value}' },
  { label: 'Только лейбл', value: '{label}' },
  { label: 'Только значение', value: '{value}' },
]);
</script>

<style scoped lang="scss"></style>
