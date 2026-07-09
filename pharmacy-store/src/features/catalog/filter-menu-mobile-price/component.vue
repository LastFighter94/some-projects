<script setup lang="ts">
import { defineEmits } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';
import { FormInput } from '@/shared/ui/form/input';
import { FormRangeEvents } from '@/shared/ui/form/range-input/model';

const props = defineProps({
  // стартовое нижнее значение //
  startFrom: {
    type: [String, Number],
    default: 20,
  },
  // стартовое верхнее значение //
  startTo: {
    type: [String, Number],
    default: 80,
  },
});

const emit = defineEmits([
  FormRangeEvents.updateValueFrom,
  FormRangeEvents.updateValueTo,
  FormRangeEvents.changeRangeStart,
  FormRangeEvents.changeRangeEnd,
  'reset',
]);

function changeStartFrom(eventOrValue: Event | string | number) {
  let raw: string;
  if (
    eventOrValue &&
    typeof eventOrValue === 'object' &&
    'target' in eventOrValue
  ) {
    raw =
      (eventOrValue.target as HTMLInputElement).value ??
      String(props.startFrom);
  } else {
    raw = String(eventOrValue ?? props.startFrom);
  }

  const value = raw;

  emit(FormRangeEvents.updateValueFrom, value);
  emit(FormRangeEvents.changeRangeStart, value);
}

function changeStartTo(eventOrValue: Event | string | number) {
  let raw: string;
  if (
    eventOrValue &&
    typeof eventOrValue === 'object' &&
    'target' in eventOrValue
  ) {
    raw =
      (eventOrValue.target as HTMLInputElement)?.value ?? String(props.startTo);
  } else {
    raw = String(eventOrValue ?? props.startTo);
  }

  const value = raw;

  emit(FormRangeEvents.updateValueTo, value);
  emit(FormRangeEvents.changeRangeEnd, value);
}

function updateStartFrom(event: Event) {
  const { value } = event.target as HTMLInputElement;
  emit(FormRangeEvents.updateValueFrom, value);
}
function updateStartTo(event: Event) {
  const { value } = event.target as HTMLInputElement;
  emit(FormRangeEvents.updateValueTo, value);
}

function reset() {
  emit('reset');
}

const { b } = useStyle('filter-menu-mobile-price');
</script>

<template>
  <div :class="b()">
    <div :class="b('header')">
      <span>Цена, ₽</span>
      <span :class="b('header-reset')" @click="reset">Сбросить</span>
    </div>
    <div :class="b('action')">
      <FormInput
        :value="startFrom"
        :show-icon-clear="false"
        type="number"
        @input="updateStartFrom"
        @blur="changeStartFrom"
      />
      <FormInput
        :value="startTo"
        :show-icon-clear="false"
        type="number"
        @input="updateStartTo"
        @blur="changeStartTo"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
.filter-menu-mobile-price {
  padding: 20px;
  &__header {
    display: flex;
    justify-content: space-between;
  }
  &__header-reset {
    cursor: pointer;
    color: color(grey-nobel);
  }
  &__action {
    display: flex;
    margin-top: 16px;
    gap: 8px;
  }
}
</style>
