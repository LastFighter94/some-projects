<template>
  <GridLoader v-if="isLoading" />
  <ErrorData v-if="!isLoading && error" :error="error" />

  <template v-if="!isLoading && !error">
    <slot></slot>
  </template>
</template>

<script setup lang="ts">
defineProps<{
  isLoading: boolean;
  error: Error | null | unknown;
}>();
</script>
