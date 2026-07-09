<template>
  <GridLoader v-if="isLoading" />
  <ErrorData v-if="!isLoading && error" :error="error" />

  <template v-if="!isLoading && !error">
    <slot></slot>
  </template>

  <div v-if="monitoring" class="monitoring">
    <div class="monitoring-body text-caption text-tertiary shadow-1">
      {{ monitoring }}
    </div>
  </div>

  <InfoTooltip v-if="info" :info="info" />
</template>

<script setup lang="ts">
import { ChartInfo } from 'src/api/dashboard/models';

defineProps<{
  isLoading: boolean;
  error: Error | null | unknown;
  monitoring?: string | null;
  info?: ChartInfo | null;
  content?: unknown;
}>();
</script>

<style scoped lang="scss">
.monitoring {
  position: absolute;
  top: 0;
  right: 30px;
  padding: 6px;
  text-align: center;
  min-width: 100px;
  min-height: 30px;

  &:hover {
    .monitoring-body {
      display: none;
    }
  }

  .monitoring-body {
    padding: 2px 6px;
    border-radius: 8px;
    line-height: normal;

    font-weight: 500;

    background-color: rgba(white, 0.8);
  }
}
</style>
