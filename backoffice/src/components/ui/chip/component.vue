<template>
  <div
    :class="b({ size, color: true })"
    :style="`
      --bg-color: rgb(var(${bgColor}));
      --color: rgb(var(${color}));
      --chip-min-width: ${minWidth}px;
    `"
  >
    <template v-if="label">
      {{ label }}
    </template>

    <template v-else>
      <slot />
    </template>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { UiChipSizes } from '@/components/ui/chip/model.ts';

defineProps({
  /**
   * Лейбл
   */
  label: {
    type: String,
    default: '',
  },
  /**
   * Цвет
   */
  color: {
    type: String,
    default: '--color-secondary-green',
  },
  /**
   * Цвет подложки
   */
  bgColor: {
    type: String,
    default: '--color-tertiary-green',
  },
  /**
   * Размер
   */
  size: {
    type: String as PropType<UiChipSizes>,
    validator: (val: UiChipSizes) => Object.values(UiChipSizes).includes(val),
    default: UiChipSizes.medium,
  },
  /**
   * Минимальная ширина
   */
  minWidth: {
    type: Number,
    default: 109,
  },
});

const { b } = useStyle('ui-chip');
</script>

<style scoped lang="scss">
$block: "ui-chip";

.#{$block} {
  display: inline-flex;
  box-sizing: border-box;
  justify-content: center;
  user-select: none;
  min-width: var(--chip-min-width, 0);

  &--color {
    color: var(--color);
    background-color: var(--bg-color);
  }

  &--size {
    &--large {
      @include fontSemi12;
      padding: 8px 16px;
      border-radius: 24px;
    }

    &--medium {
      @include fontSemi12;
      padding: 8px 16px;
      border-radius: 8px;
    }

    &--small {
      @include font10;
      padding: 2px 6px;
      border-radius: 4px;
      line-height: 18px;
    }
  }
}
</style>
