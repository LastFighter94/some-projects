<template>
  <button :class="b(true)" type="button">
    <SvgIcon name="menu" />
  </button>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';

const { b } = useStyle('button-menu');
</script>

<style lang="scss" scoped>
$block: button-menu;

.#{$block} {
  display: flex;
  width: 36px;
  height: 36px;
  padding: 0 8px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  border-radius: 6px;
  background-color: color('ghost-lavender');
  border: 0;

  @include hover {
    background-color: color('ice-moon');
  }
}
</style>
