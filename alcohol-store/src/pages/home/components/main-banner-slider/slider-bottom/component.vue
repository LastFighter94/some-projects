<template>
  <div :class="b()">
    <!-- Первый слот — верхний блок -->
    <div :class="b('top')">
      <slot name="top" />
    </div>

    <div :class="b('buttons')">
      <slot name="buttons" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';

const { b } = useStyle('main-banner-slider-bottom');
</script>

<style scoped lang="scss">
$block: 'main-banner-slider-bottom';

.#{$block} {
  display: flex;
  gap: 12px;

  &__top {
    width: 100%;
  }

  &__buttons {
    display: flex;
    gap: 4px;
  }
}
</style>
