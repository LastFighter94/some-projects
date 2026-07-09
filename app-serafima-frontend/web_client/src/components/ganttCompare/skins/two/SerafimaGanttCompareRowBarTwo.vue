<template>
  <div class="serafima-gantt-bar">
    <div class="serafima-gantt-bar-row">
      <!-- PLAN -->
      <div
        v-if="plan"
        :class="[
          `bar bar-plan ${planClasses}`,
          { 'bar-plan-delay-start': delayStart || leadStart },
          { 'bar-plan-delay-end': delayEnd },
        ]"
        :style="{
          left: `${plan.left}px`,
          width: `${plan.width}px`,
        }"
      ></div>
      <!-- DELAY -->
      <div
        v-if="delayStart"
        class="bar bar-delay bar-delay-start"
        :style="{
          left: `${delayStart.left}px`,
          width: `${delayStart.width}px`,
        }"
      ></div>
      <div
        v-if="delayEnd"
        class="bar bar-delay bar-delay-end"
        :style="{
          left: `${delayEnd.left}px`,
          width: `${delayEnd.width}px`,
        }"
      ></div>
    </div>
    <div class="serafima-gantt-bar-row">
      <!-- FACT -->
      <div
        v-if="fact"
        :class="[
          `bar bar-fact ${factClasses}`,
          { 'bar-fact-lead-start': leadStart },
        ]"
        :style="{
          left: `${fact.left}px`,
          width: `${fact.width}px`,
        }"
      ></div>
      <!-- LEAD -->
      <div
        v-if="leadStart && showLead"
        class="bar bar-lead bar-lead-start"
        :style="{
          left: `${leadStart.left}px`,
          width: `${leadStart.width}px`,
        }"
      ></div>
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
import { GanttItemWithCompare } from '../../model';

dayjs.extend(minMax);
dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

const props = defineProps<{
  row: SerafimaGanttChartRow;
  chart: SerafimaGanttChartRow['chart'];
  label: string;
  showLead: boolean;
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
  const begin = bar.started_fact || bar.started_predict;
  const end = bar.finished_fact || bar.finished_predict;

  return getBarRange(begin, end);
});

const fact = computed(() => {
  const bar = props.row.raw as unknown as GanttItemWithCompare;

  const started = bar.compare_started_fact;
  const finished = bar.compare_finished_fact;

  if (started && finished && dayjs(finished).isSameOrAfter(dayjs(started))) {
    return getBarRange(started, finished);
  }

  return null;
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

const delayStart = computed(() => {
  const bar = props.row.raw as unknown as GanttItemWithCompare;

  const started = bar.started_fact || bar.started_predict;
  const finished = bar.compare_started_fact;

  if (started && finished && dayjs(finished).isSameOrAfter(dayjs(started))) {
    return getBarRange(started, finished);
  }

  return null;
});

const delayEnd = computed(() => {
  const bar = props.row.raw as unknown as GanttItemWithCompare;

  const started = bar.finished_fact || bar.finished_predict;
  const finished = bar.compare_finished_fact;

  if (started && finished && dayjs(finished).isSameOrAfter(dayjs(started))) {
    return getBarRange(started, finished);
  }

  return null;
});

const leadStart = computed(() => {
  const bar = props.row.raw as unknown as GanttItemWithCompare;

  const started = bar.compare_started_fact;
  const finished = bar.started_fact || bar.started_predict;

  if (started && finished && dayjs(finished).isSameOrAfter(dayjs(started))) {
    return getBarRange(started, finished);
  }

  return null;
});

const factClasses = computed(() => {
  const bar = props.row.raw as unknown as GanttItem;

  const milestoneClass = bar.is_control_milestone
    ? 'bar-control-milestone'
    : bar.is_key_milestone
      ? 'bar-key-milestone'
      : '';

  return milestoneClass;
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
}
.bar-plan {
  background-color: rgba(#3b88ec, 0.9);
}
.bar-fact {
  background-color: rgba(#33ae8b, 0.9);
}
.bar-predict {
  border: 1px dashed #6c869e;
}
.bar-delay {
  background-color: rgba(#ef615a, 0.9);
}
.bar-lead {
  background-color: rgba(#ffd166, 0.9);
}

.bar-delay-start,
.bar-lead-start,
.bar-plan-delay-end {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
.bar-delay-end,
.bar-plan-delay-start {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}
</style>
