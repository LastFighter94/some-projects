<template>
  <DashboardBox title="Пример виджета">
    <div
      class="bg-grey-1 bordered full-width text-tertiary flex-center height-widget"
    >
      <CustomizeChart :data :options :type />
    </div>
  </DashboardBox>
</template>

<script setup lang="ts">
import { ChartOptions, ChartData } from 'chart.js';
import { CustomizeChartType } from 'src/modules/chartPlayground/types';

defineProps<{
  data: ChartData;
  options: ChartOptions;
  type: CustomizeChartType;
}>();
</script>

<style scoped lang="scss"></style>
