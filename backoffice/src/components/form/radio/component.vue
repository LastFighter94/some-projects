<template>
  <label
    :class="b({ checked: isChecked })"
  >
    <input
      ref="inputElement"
      type="radio"
      :value="value"
      :class="b('control')"
      :checked="isChecked"
      @change="onChange"
    >

    <formLabel
      v-if="label"
      tag="span"
      :class="b('label')"
      :label="label"
      :tooltip-text="tooltipText"
    />
  </label>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { ref, computed, onMounted, watch } from 'vue';
import type { FormRadioValue } from './model';
import { FormRadioEvent } from './model';
import { useStyle } from '@/utils/style.ts';
import { formLabel } from '@/components/form/label';

const props = defineProps({
  /**
   * Текущее значение - в модели
   */
  value: {
    type: [String, Number, Boolean] as PropType<FormRadioValue>,
    default: '',
  },
  /**
   * Значение которое должно быть у радио инпута когда выбираем
   */
  modelValue: {
    type: [String, Number, Boolean] as PropType<FormRadioValue>,
    default: true,
  },
  /**
   * Лейбл
   */
  label: {
    type: String,
    default: '',
  },
  /**
   * Текст подсказки
   */
  tooltipText: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(Object.values(FormRadioEvent));

const inputElement = ref<HTMLInputElement | null>(null);

const { b } = useStyle('form-radio');

const isChecked = computed((): boolean => props.value === props.modelValue);

onMounted(() => {
  if (inputElement.value) {
    inputElement.value.checked = isChecked.value;
  }
});

function onChange(): void {
  emit(FormRadioEvent.updateValue, props.modelValue);
}

watch(() => props.value, () => {
  if (inputElement.value) {
    inputElement.value.checked = isChecked.value;
  }
});
</script>

<style lang="scss" scoped>
.form-radio {
  position: relative;
  display: flex;
  grid-column-gap: 12px;
  align-items: center;
  cursor: pointer;
  outline: none;

  @include hover {
    &::before {
      box-shadow: inset 0 0 0 1px color(secondary-gray-3);
    }
  }

  &--checked {
    &::before {
      box-shadow: inset 0 0 0 2px color(primary-blue) !important;
    }
  }

  &::before {
    position: relative;
    display: flex;
    flex-shrink: 0;
    box-sizing: initial;
    width: 24px;
    height: 24px;
    box-shadow: inset 0 0 0 1px color(secondary-gray-2);
    border-radius: 50%;
    cursor: pointer;
    transition: box-shadow 0.25s;
    content: "";
    user-select: none;
  }

  &::after {
    position: absolute;
    top: 5px;
    left: 5px;
    display: flex;
    box-sizing: initial;
    width: 14px;
    height: 14px;
    margin: auto;
    background-color: color(primary-blue);
    border-radius: 50%;
    transform: scale(0);
    transition: transform 0.15s ease-out;
    content: "";
    user-select: none;
  }

  &--checked {
    &::after {
      transform: scale(1);
    }
  }

  &__control {
    position: absolute;
    left: 0;
    z-index: -1;
    outline: none;
    opacity: 0;
  }

  &__label {
    @include font16;
  }
}
</style>
