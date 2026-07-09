<template>
  <div class="full-height flex flex-center">
    <q-btn
      dense
      flat
      color="tertiary"
      icon="keyboard_arrow_left"
      size="13px"
      @click="paginationPrev"
    />
    <div style="width: calc(100% - 64px)" class="flex flex-center">
      <q-btn
        v-for="year in yearOptions"
        :key="year"
        dense
        flat
        class="q-ma-xs"
        :color="year === modelValue ? 'accent' : 'secondary'"
        :label="year"
        @click="selectYear(year)"
      />
    </div>
    <q-btn
      dense
      flat
      color="tertiary"
      icon="keyboard_arrow_right"
      size="13px"
      @click="paginationNext"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits(['update:modelValue']);

const props = defineProps<{
  modelValue: number;
}>();

const step = 20;

const yearOptions = ref<number[]>([]);

function generateYearOptions(first: number) {
  const result: number[] = [];
  Array.from({ length: step }, (_, i) => first + i).forEach((i) => {
    result.push(i);
  });
  return result;
}

function paginationNext() {
  const first = yearOptions.value[0];
  yearOptions.value = generateYearOptions(first + step);
}

function paginationPrev() {
  const first = yearOptions.value[0];
  yearOptions.value = generateYearOptions(first - step);
}

function selectYear(year: number) {
  emit('update:modelValue', year);
}

const start = Math.floor(props.modelValue / 10) * 10;
yearOptions.value = generateYearOptions(start);
</script>

<style scoped lang="scss"></style>
