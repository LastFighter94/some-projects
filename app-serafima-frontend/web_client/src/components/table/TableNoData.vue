<template>
  <q-icon
    name="info_outline"
    size="20px"
    class="q-mr-sm"
    color="tertiary"
  ></q-icon>
  <div class="text-weight-medium text-tertiary" style="font-size: 13px">
    {{ message }}
    <slot name="after-message"></slot>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  message: string;
}>();
</script>

<style scoped lang="scss"></style>
