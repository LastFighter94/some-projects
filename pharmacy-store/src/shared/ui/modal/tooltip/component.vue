<template>
  <ModalDropdown
    theme="secondary"
    :placement="placement"
    :triggers="['hover']"
    :width="width"
    :offset-main="offsetMain"
    :offset-cross="offsetCross"
    :delay="200"
    component="menu"
  >
    <slot />

    <template #popper>
      <div :class="b()">
        {{ text }}
      </div>
    </template>
  </ModalDropdown>
</template>

<script setup lang="ts">
import {
  ModalDropdown,
  ModalDropDownPlacements,
} from '@/shared/ui/modal/dropdown';
import { useStyle } from '@/shared/lib/style.ts';

defineProps({
  /**
   * Позиционирование
   */
  placement: {
    type: String,
    validator: (value: string) => ModalDropDownPlacements.includes(value),
    default: 'top',
  },
  /**
   * Ширина раскрываемой части
   */
  width: {
    type: String,
    default: '180px',
  },
  /**
   * Отступ по главной оси
   */
  offsetMain: {
    type: Number,
    default: 13,
  },
  /**
   * Отступ по дополнительной оси
   */
  offsetCross: {
    type: Number,
    default: 0,
  },
  /**
   * Текст подсказки
   */
  text: {
    type: String,
    default: '',
  },
});

const { b } = useStyle('modal-tooltip');
</script>

<style scoped lang="scss">
.modal-tooltip {
  @include fontSmall;

  padding: 8px;
  color: color(black-dark);
}
</style>
