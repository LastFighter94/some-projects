<template>
  <div class="serafima-gantt-bar">
    <!-- PLAN -->
    <div
      v-if="plan"
      :class="`bar bar-plan ${planClasses}`"
      :style="{
        left: `${plan.left}px`,
        width: `${plan.width}px`,
      }"
    ></div>

    <!-- FACT -->
    <div
      v-if="fact"
      :class="`bar bar-fact ${factClasses}`"
      :style="{
        left: `${fact.left}px`,
        width: `${fact.width}px`,
      }"
    ></div>

    <!-- DELAY -->
    <div
      v-if="delayStart"
      class="bar bar-delay"
      :style="{
        left: `${delayStart.left}px`,
        width: `${delayStart.width}px`,
      }"
    ></div>
    <div
      v-if="delayEnd"
      class="bar bar-delay"
      :style="{
        left: `${delayEnd.left}px`,
        width: `${delayEnd.width}px`,
      }"
    ></div>

    <!-- LEAD -->
    <div
      v-if="leadStart && showLead"
      class="bar bar-lead"
      :style="{
        left: `${leadStart.left}px`,
        width: `${leadStart.width}px`,
      }"
    ></div>

    <!-- LABEL -->
    <div
      v-if="plan && plan.width > 300"
      class="bar q-px-md"
      :style="{
        left: `${plan.left}px`,
        width: `${plan.width}px`,
      }"
    >
      {{ label }}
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

const countDay = getRangeDifference(props.chart.begin, props.chart.end, 'day');
// dayjs(props.chart.end).diff(props.chart.begin, 'day') + 1;
const widthDay = props.chart.width / countDay;

function getBarRange(
  started: string | number | undefined,
  finished: string | number | undefined,
) {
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
  const left = calculateBarLeft(chart.begin, begin, widthDay, 'day');
  const width = calculateBarWidth(begin, end, widthDay, 'day');

  return {
    begin,
    end,
    left,
    width,
  };
}

const plan = computed(() => {
  const bar = props.row.raw as unknown as GanttItemWithCompare;

  // const started = bar.started_fact || bar.started_plan;
  // const finished = bar.finished_fact || bar.finished_plan;
  const started = bar.started_fact;
  const finished = bar.finished_fact;

  return getBarRange(started, finished);
});

const fact = computed(() => {
  const bar = props.row.raw as unknown as GanttItemWithCompare;

  return getBarRange(bar.compare_started_fact, bar.compare_finished_fact);
});

const delayStart = computed(() => {
  const bar = props.row.raw as unknown as GanttItemWithCompare;

  const started = bar.started_fact || bar.started_plan;
  const finished = bar.compare_started_fact;

  if (started && finished && dayjs(finished).isSameOrAfter(dayjs(started))) {
    return getBarRange(started, finished);
  }

  return null;
});

const delayEnd = computed(() => {
  const bar = props.row.raw as unknown as GanttItemWithCompare;

  const started = bar.finished_fact || bar.finished_plan;
  const finished = bar.compare_finished_fact;

  if (started && finished && dayjs(finished).isSameOrAfter(dayjs(started))) {
    return getBarRange(started, finished);
  }

  return null;
});

const leadStart = computed(() => {
  const bar = props.row.raw as unknown as GanttItemWithCompare;

  const started = bar.compare_started_fact;
  const finished = bar.started_fact || bar.started_plan;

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
  height: 80%;

  color: #fff;
  font-weight: 600;

  // overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.bar {
  display: flex;
  align-items: center;

  height: 100%;
  width: 100%;

  position: absolute;
  overflow: hidden;

  &.bar-key-milestone {
    &::after {
      position: absolute;
      right: 0;
      content: ' ';
      width: 12px;
      height: 12px;
      color: #f59e0b;
      background-color: #f59e0b;
      font-size: 90%;
      margin: 8px;
      // padding: 2px;
      transform: rotate(45deg);
    }
  }
  &.bar-control-milestone {
    &::after {
      position: absolute;
      right: 0;
      content: ' ';
      width: 12px;
      height: 12px;
      color: #ef615a;
      background-color: #ef615a;
      font-size: 90%;
      margin: 8px;
      // padding: 2px;
      transform: rotate(45deg);
    }
  }
}
.bar-plan {
  background-color: rgba(#209372, 0.9);
}
.bar-fact {
  background: repeating-linear-gradient(
    -45deg,
    #209372,
    #209372 10px,
    #369e80 10px,
    #369e80 20px
  );
}
.bar-delay {
  background: repeating-linear-gradient(
    -45deg,
    #209372,
    #209372 10px,
    #737f68 10px,
    #737f68 20px
  );
  border: 3px solid #ef615a99;
}
.bar-lead {
  background: repeating-linear-gradient(
    -45deg,
    #209372,
    #209372 10px,
    #9eae4f 10px,
    #9eae4f 20px
  );

  border: 3px solid #f7d987;
}
</style>
