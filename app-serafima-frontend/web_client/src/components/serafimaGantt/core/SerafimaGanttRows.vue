<template>
  <div class="serafima-gantt-rows" :style="`width: ${chartWidth}px;`">
    <div
      v-for="row in rows"
      :key="row.id"
      class="serafima-gantt-row"
      :style="`height: ${rowHeight}px`"
    >
      <div
        :id="`bar-wrapper-${row.id}`"
        class="serafima-gantt-bar-wrapper"
        :style="{
          width: `${row.chart.width}px`,
          left: `${row.chart.left}px`,
        }"
      >
        <slot name="bar" :row="row" :chart="row.chart" :label="row.label">
          <div class="serafima-gantt-bar">
            {{ row.label }}
          </div>
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { SerafimaGanttChartRow } from 'src/components/serafimaGantt/models';

withDefaults(
  defineProps<{
    rows: Array<SerafimaGanttChartRow>;
    rowHeight: number;
    scrollPositionY: number;
    chartWidth: number;
  }>(),
  {
    rows: () => [],
  },
);

// TODO: возможно скрывать лишние бары, которых не видно
// function checkVisibleBar(chart) {
//   return (
//     dayjs(chart.begin).isSameOrBefore(visibleRange.value.end) &&
//     dayjs(chart.end).isSameOrAfter(visibleRange.value.begin)
//   );
// }
</script>

<style scoped lang="scss">
.serafima-gantt-row {
  position: relative;
  overflow-x: hidden;
}
.serafima-gantt-bar-wrapper {
  position: absolute;

  height: 100%;

  display: flex;
  justify-content: center;
  align-items: center;
}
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
