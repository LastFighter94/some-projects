<template>
  <label :class="b({ checked: isChecked, disabled, requiredField })">
    <input
      ref="inputElement"
      type="radio"
      :value="value"
      :class="b('control')"
      :checked="isChecked"
      @change="onChange"
    />

    <span v-if="label">
      {{ label }}
    </span>
  </label>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { ref, computed, onMounted, watch } from 'vue';
import type { FormRadioValue } from './model';
import { FormRadioEvent } from './model';
import { useStyle } from '~/shared/lib/style.ts';

const props = defineProps({
  /**
   * Текущее значение - в модели
   */
  value: {
    type: [String, Number, Boolean] as PropType<FormRadioValue>,
    default: '',
  },
  /**
   * Значение которое должно быть у радио input когда выбираем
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
  disabled: {
    type: Boolean,
    default: false,
  },
  requiredField: {
    type: Boolean,
    default: false,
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

watch(
  () => props.value,
  () => {
    if (inputElement.value) {
      inputElement.value.checked = isChecked.value;
    }
  },
);
</script>

<style lang="scss" scoped>
$block: 'form-radio';

.#{$block} {
  position: relative;
  display: flex;
  grid-column-gap: 12px;
  align-items: center;
  cursor: pointer;
  outline: none;

  @include hover {
    &::before {
      box-shadow: inset 0 0 0 2px color('bluebell');
    }
  }

  &--checked {
    &::before {
      box-shadow: inset 0 0 0 7px color('amethyst-purple') !important;
    }

    @include hover {
      &::before {
        box-shadow: inset 0 0 0 7px color('bluebell') !important;
      }
    }
  }

  &--disabled {
    &::before {
      box-shadow: inset 0 0 0 17px color('wisteria-cloud') !important;
    }

    // странно делать disabled + hover на radio button - поэтому в примечание
    //@include hover {
    //  &::before {
    //    box-shadow: inset 0 0 0 7px color('wisteria-cloud') !important;
    //  }
    //}
  }

  &--requiredField {
    &::before {
      box-shadow: inset 0 0 0 2px color('red-error') !important;
    }
  }

  &::before {
    position: relative;
    display: flex;
    flex-shrink: 0;
    box-sizing: initial;
    width: 24px;
    height: 24px;
    box-shadow: inset 0 0 0 2px color('grey-line');
    border-radius: 50%;
    cursor: pointer;
    transition: box-shadow 0.25s;
    content: '';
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
    background-color: color('amethyst-purple');
    border-radius: 50%;
    transform: scale(0);
    transition: transform 0.15s ease-out;
    content: '';
    user-select: none;
  }

  &__control {
    position: absolute;
    left: 0;
    z-index: -1;
    outline: none;
    opacity: 0;
  }
}
</style>
