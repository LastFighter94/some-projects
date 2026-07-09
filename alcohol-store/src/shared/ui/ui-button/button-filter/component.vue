<template>
  <button :class="b(true)" type="button">
    <div v-if="isActive" :class="b('circle')" />
    <SvgIcon name="filter" />
    {{ name }}
  </button>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';

defineProps({
  isActive: {
    type: Boolean,
    default: false,
  },
  name: {
    type: String,
    default: 'Фильтры',
  },
});

const { b } = useStyle('button-filter');
</script>

<style lang="scss" scoped>
$block: button-filter;

.#{$block} {
  display: inline-flex;
  padding: 10px 12px;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  border-radius: 40px;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: 130%; /* 18.2px */
  border: none;
  -webkit-appearance: none;
  transition: background-color 0.25s;
  background-color: color('white-tab');
  font-family: Manrope, sans-serif;
  position: relative;

  &__circle {
    width: 6px;
    height: 6px;
    position: absolute;
    left: 28px;
    top: 9px;
    background-color: color('amethyst-purple');
    border-radius: 50%;
  }
}
</style>
