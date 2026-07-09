<template>
  <p v-if="value" :class="b(true)">
    {{ formatCurrency(value) }}
  </p>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style.ts';
import { formatCurrency } from '@/shared/lib/formatter';

defineProps({
  value: {
    type: Number,
    default: 0,
  },
});

const { b } = useStyle('ui-discount');
</script>

<style scoped lang="scss">
$block: ui-discount;

.#{$block} {
  display: flex;
  align-items: center;
  color: color(grey-nobel);
  text-decoration: line-through;
}
.#{$block}--theme--gz {
}
.#{$block}--theme--366 {
  color: color(grey-dim);
  text-decoration-color: color(secondary);
}
</style>
