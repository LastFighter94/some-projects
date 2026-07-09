<template>
  <button :class="[b(true), `button-sort--${variant}`]" type="button">
    <SvgIcon name="sort" />
    <div v-if="isActive !== false" :class="b('circle')" />
  </button>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import type { ButtonSortTypes } from './model.ts';

withDefaults(
  defineProps<{
    isActive?: boolean;
    variant?: ButtonSortTypes;
  }>(),
  {
    isActive: false,
    variant: 'default',
  },
);

const { b } = useStyle('button-sort');
</script>

<style lang="scss" scoped>
$block: button-sort;

.#{$block} {
  display: flex;
  width: 50px;
  height: 50px;
  padding: 13px;
  justify-content: center;
  align-items: center;
  background-color: color('white-tab');
  border-radius: 40px;
  border: 0;
  position: relative;

  &__circle {
    width: 6px;
    height: 6px;
    position: absolute;
    right: 6px;
    top: 11px;
    background-color: color('amethyst-purple');
    border-radius: 50%;
  }

  &--default {
    width: 40px;
    height: 40px;
  }
}

.#{$block}--primary {
  padding: 10px;
  width: 40px;
  height: 40px;
}
</style>
