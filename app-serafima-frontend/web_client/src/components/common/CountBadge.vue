<template>
  <span :class="`card-badge bg-${color || 'negative'}`"
    ><slot>{{ count || 0 }}</slot>
  </span>
</template>

<script setup lang="ts">
defineProps<{
  count?: number;
  color?: string;
}>();
</script>

<style scoped lang="scss">
.card-badge {
  display: inline-flex;
  justify-content: center;
  align-items: center;

  height: 18px;
  min-width: 18px;
  border-radius: 99px;
  padding: 3px;

  font-size: 11px;
  line-height: 18px;
  font-weight: 600;

  color: $white;
  // background-color: $attention;
}
</style>
