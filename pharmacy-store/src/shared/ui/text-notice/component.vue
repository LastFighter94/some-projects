<template>
  <p
    v-if="text"
    :class="b(true, { warning: warning && !error, error: error && !warning })"
  >
    <span>{{ text }}</span>
    <slot />
  </p>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style.ts';

defineProps({
  text: String,
  warning: Boolean,
  error: Boolean,
});

const { b } = useStyle('text-message');
</script>

<style scoped lang="scss">
$block: text-message;

.#{$block} {
  @include fontCapture();
  padding: 8px 12px;
  border-radius: 4px;
}
.#{$block}--theme--gz,
.#{$block}--theme--366 {
  &.#{$block}--warning {
    background-color: #fff2e5;
    color: color(mine-shaft);
  }
  &.#{$block}--error {
    background-color: #ffecec;
    color: color(mine-shaft);
  }
}
</style>
