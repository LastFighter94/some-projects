<template>
  <div class="empty-box" />
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  content?: unknown;
}>();
</script>

<style scoped lang="scss">
.empty-box {
  width: 100%;
  max-width: 1200px;
  height: 440px;
  box-sizing: border-box;
}
</style>
