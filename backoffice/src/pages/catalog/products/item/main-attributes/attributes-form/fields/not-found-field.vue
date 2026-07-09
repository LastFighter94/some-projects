<template>
  <div :class="b()">
    Not found field {{ attribute?.type }}
  </div>
</template>

<script setup lang="ts">
import { FieldProps } from './model.ts';
import { useStyle } from '@/utils/style.ts';

defineProps(FieldProps);

const { b } = useStyle('not-found-field');
</script>

<style scoped lang="scss">
.not-found-field {
  color: color(secondary-gray-4);
}
</style>
