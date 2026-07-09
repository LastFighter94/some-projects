<template>
  <q-select
    v-model="zoomValue"
    dense
    outlined
    color="accent"
    class="q-mx-sm"
    emit-value
    map-options
    :options="zoomOptions"
    :option-disable="zoomCannotSelect"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useUrl } from 'src/composables/useUrl';
import dayjs from 'dayjs';

const emit = defineEmits(['update:modelValue']);

const props = defineProps<{
  modelValue: string;
}>();

const { queryParams } = useUrl();

const zoomOptions = [
  { label: 'Дни', value: 'day' },
  { label: 'Недели', value: 'week' },
  { label: 'Месяца', value: 'month' },
  { label: 'Года', value: 'year' },
] as const;

const zoomValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

function zoomCannotSelect(item: { value: string }) {
  // TODO написать общую функцию
  const queryFrom = queryParams.value.from;
  const queryTo = queryParams.value.to;
  if (!queryFrom || !queryTo) {
    return true;
  }
  const rangeMonth = dayjs(queryTo).diff(queryFrom, 'month');

  if (item.value === 'day' && rangeMonth > 12) {
    return true;
  }
  return false;
}
</script>

<style scoped lang="scss"></style>
