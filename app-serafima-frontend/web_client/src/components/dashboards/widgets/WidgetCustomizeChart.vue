<template>
  <DashboardBox :title="props.title">
    <div class="chart-container bg-inverted border">
      <ChartCustomizeViewer :payload="payload" />
    </div>
  </DashboardBox>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { TCustomizeChart } from 'src/modules/chartPlayground';

const props = defineProps<{
  title: string;
  content?: {
    payload: TCustomizeChart;
  };
}>();

const payload = computed(() => props.content?.payload);
</script>

<style scoped lang="scss">
.chart-container {
  width: 100%;
  height: 400px;

  position: relative;
}
</style>
