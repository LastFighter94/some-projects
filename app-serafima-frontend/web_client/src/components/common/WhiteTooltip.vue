<template>
  <q-tooltip class="tooltip-body bg-white text-primary shadow-1">
    <template v-if="$slots.title">
      <div class="tooltip-title text-secondary">
        <slot name="title"></slot>
      </div>
    </template>
    <slot></slot>
  </q-tooltip>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.tooltip-body {
  border-radius: 12px;
  overflow: hidden;
  max-width: 400px;
  padding: 12px;
}
.tooltip-title {
  overflow: hidden;
  max-width: 400px;

  padding: 12px;
  font-size: 14px;
}
</style>
