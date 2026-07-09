<template>
  <div class="flex flex-center q-ma-xl">
    <q-spinner-grid color="accent" :size="gridSize" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  size?: 'sm' | 'md' | 'lg' | number;
}>();

const gridSize = computed(() => {
  if (!props.size) {
    return '40px';
  }
  if (typeof props.size === 'number') {
    return `${props.size}px`;
  }
  const mapSize = {
    sm: '24px',
    md: '40px',
    lg: '60px',
  };

  return mapSize[props.size] ?? '40px';
});
</script>
