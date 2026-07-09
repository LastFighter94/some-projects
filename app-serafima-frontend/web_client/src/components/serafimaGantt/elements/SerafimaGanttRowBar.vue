<template>
  <div class="serafima-gantt-bar">{{ row.label }}</div>
</template>

<script setup lang="ts">
import { SerafimaGanttChartRow } from 'src/components/serafimaGantt/models';

defineProps<{
  row: SerafimaGanttChartRow;
  chart: SerafimaGanttChartRow['chart'];
  label: string;
}>();
</script>

<style scoped lang="scss">
.serafima-gantt-bar {
  display: flex;
  align-items: center;

  width: 100%;
  height: 80%;

  background-color: rgba(#209372, 0.9);
  color: #fff;
  font-weight: 600;

  padding: 0 12px;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
