<template>
  <div class="serafima-gantt-bar">
    <div class="serafima-gantt-bar-row">
      <!-- PLAN -->
      <div
        v-if="plan"
        :class="`bar bar-plan ${planClasses}`"
        :style="{
          left: `${plan.left}px`,
          width: `${plan.width}px`,
        }"
      ></div>
    </div>
    <div class="serafima-gantt-bar-row">
      <!-- FACT -->
      <div
        v-if="factNull"
        :class="`bar bar-fact-future ${factClasses}`"
        :style="{
          left: `${factNull.left}px`,
          width: `${factNull.width}px`,
        }"
      />
      <div
        v-else-if="fact"
        :class="`bar bar-fact ${factClasses}`"
        :style="{
          left: `${fact.left}px`,
          width: `${fact.width}px`,
        }"
      />

      <!-- PREDICT -->
      <div
        v-if="predict"
        class="bar bar-predict"
        :style="{
          left: `${predict.left}px`,
          width: `${predict.width}px`,
        }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { SerafimaGanttChartRow } from 'src/components/serafimaGantt/models';
import type { GanttItem } from 'src/api/models';
import dayjs from 'dayjs';
import minMax from 'dayjs/plugin/minMax';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import {
  getRangeDifference,
  calculateBarWidth,
  calculateBarLeft,
} from 'src/components/serafimaGantt/serafimaGantt';

dayjs.extend(minMax);
dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

const props = defineProps<{
  row: SerafimaGanttChartRow;
  chart: SerafimaGanttChartRow['chart'];
  label: string;
}>();

const widthDay = computed(() => {
  const countDay = getRangeDifference(
    props.chart.begin,
    props.chart.end,
    'day',
  );
  return props.chart.width / countDay;
});

function getBarRange(started: string | number, finished: string | number) {
  const { chart } = props;

  // Пустые значения
  if (!started || !finished) {
    return null;
  }

  const start = dayjs.max(dayjs(chart.chartBegin), dayjs(started));
  const finish = dayjs.min(dayjs(chart.chartEnd), dayjs(finished));

  // За пределами row
  if (
    start.isSameOrAfter(chart.chartEnd) ||
    finish.isSameOrBefore(chart.chartBegin)
  ) {
    return null;
  }

  const begin = start.format('YYYY-MM-DD');
  const end = finish.format('YYYY-MM-DD');
  const left = calculateBarLeft(chart.begin, begin, widthDay.value, 'day');
  const width = calculateBarWidth(begin, end, widthDay.value, 'day');

  return {
    begin,
    end,
    left,
    width,
  };
}

const plan = computed(() => {
  const bar = props.row.raw as unknown as GanttItem;

  return getBarRange(bar.started_plan, bar.finished_plan);
});

const fact = computed(() => {
  const bar = props.row.raw as unknown as GanttItem;

  return getBarRange(bar.started_fact, bar.finished_fact);
});

const factNull = computed(() => {
  const bar = props.row.raw as unknown as GanttItem;
  if (bar.finished_fact) {
    return null;
  }

  return getBarRange(bar.started_fact, dayjs().format('YYYY-MM-DD'));
});

const predict = computed(() => {
  const bar = props.row.raw as unknown as GanttItem;

  // У завершенных не показываем прогноз
  if (bar.finished_fact && bar.started_fact) {
    return null;
  }

  const start =
    !bar.finished_fact && bar.started_fact
      ? bar.started_fact
      : bar.started_predict || bar.started_plan;

  const finished = bar.finished_predict || bar.finished_plan;

  return getBarRange(start, finished);
});

const planClasses = computed(() => {
  const bar = props.row.raw as unknown as GanttItem;

  if (bar.finished_fact) return '';

  const milestoneClass = bar.is_control_milestone
    ? 'bar-control-milestone'
    : bar.is_key_milestone
      ? 'bar-key-milestone'
      : '';

  return milestoneClass;
});

const factClasses = computed(() => {
  const bar = props.row.raw as unknown as GanttItem;

  const milestoneClass = bar.is_control_milestone
    ? 'bar-control-milestone'
    : bar.is_key_milestone
      ? 'bar-key-milestone'
      : '';

  const complete = bar.finished_fact ? 'bar-fact-complete' : 'bar-fact-future';

  return `${milestoneClass} ${complete}`;
});
</script>

<style scoped lang="scss">
.serafima-gantt-bar {
  position: relative;

  width: 100%;
  height: 70%;

  color: #fff;
  font-weight: 600;

  text-overflow: ellipsis;
  white-space: nowrap;

  display: flex;
  flex-direction: column;

  .serafima-gantt-bar-row {
    position: relative;

    width: 100%;
    height: 100%;

    display: flex;
    align-items: center;
  }
}
.bar {
  display: flex;
  align-items: center;

  height: 80%;
  width: 100%;

  position: absolute;
  overflow: hidden;

  border-radius: 4px;
  &.bar-key-milestone {
    &::after {
      position: absolute;
      right: 0;
      content: ' ';
      width: 8px;
      height: 8px;
      color: #f59e0b;
      background-color: #f59e0b;
      font-size: 90%;
      margin: 4px;
      // padding: 2px;
      transform: rotate(45deg);
    }
  }
  &.bar-control-milestone {
    &::after {
      position: absolute;
      right: 0;
      content: ' ';
      width: 8px;
      height: 8px;
      color: #ef615a;
      background-color: #ef615a;
      font-size: 90%;
      margin: 4px;
      // padding: 2px;
      transform: rotate(45deg);
    }
  }
  &.bar-fact-complete {
    &::after {
      position: absolute;
      right: 0;
      content: '✔';
      font-size: 90%;
      margin: 0 4px;
    }
  }
  &.bar-fact-future {
    &::after {
      position: absolute;
      right: 0;
      content: '→';
      font-size: 90%;
      margin: 0 4px;
    }
  }
}
.bar-plan {
  // background-color: rgba(#3b88ec, 0.9); old
  background-color: rgba($gantt-plan, 0.9);
}
.bar-fact {
  // background-color: rgba(#33ae8b, 0.9); old
  background-color: rgba($gantt-fact, 0.9);
}
.bar-fact-future {
  // background-color: rgba(#33ae8b, 0.9); old
  background-color: rgba($gantt-predict, 0.9);
}
.bar-predict {
  // border: 1px dashed #6c869e; old
  border: 1px dashed $gantt-predict;
}
</style>
