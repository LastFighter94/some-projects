<template>
  <div :class="b(true)">
    <SvgIcon name="svgGeo" /> Определить местоположение
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';

const { b } = useStyle('button-geo');
</script>

<style lang="scss" scoped>
$block: button-geo;

.#{$block} {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: color('amethyst-purple');
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 130%; /* 22.4px */

  @include hover {
    color: color('bluebell');
  }

  @include tablet {
    font-size: 16px;
    line-height: 140%; /* 22.4px */
  }
}
</style>
