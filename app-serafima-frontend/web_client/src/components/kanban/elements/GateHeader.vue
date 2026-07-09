<template>
  <div class="gate-header q-mx-sm q-my-md q-gutter-x-md">
    <span class="flex items-center text-weight-medium text-secondary">
      {{ title }}
    </span>
    <div class="flex items-center no-wrap shrink-0">
      <q-icon name="error_outline" color="tertiary" size="xs"></q-icon>
      <span class="text-tertiary text-counter">{{ countTask }}</span>
      <span class="q-px-xs"></span>
      <q-icon name="chat_bubble_outline" color="tertiary" size="xs"></q-icon>
      <span class="text-tertiary text-counter">{{ countMessage }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  countTask: number;
  countMessage: number;
}>();
</script>

<style scoped lang="scss">
.gate-header {
  display: flex;
  justify-content: space-between;

  max-width: $gate-max-width;
  min-width: $gate-min-width;

  height: 50px;

  background-color: $border;
  border-radius: 8px;
  padding: 0px 16px;

  .text-counter {
    font-weight: 500;
    font-size: 12px;
    padding: 0 4px;
  }
}
</style>
