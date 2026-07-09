<template>
  <q-tooltip
    v-if="row"
    anchor="top left"
    self="bottom left"
    class="tooltip-wrapper bg-white text-primary q-px-md q-py-sm shadow-2"
  >
    <div class="row tooltip-title q-mb-md">
      {{ props.row.label }}
    </div>

    <div class="tooltip-body">
      <div class="tooltip-text q-mb-xs row">
        <span class="col-2 flex flex-center">
          <div class="tooltip-avatar tooltip-avatar-plan" />
        </span>

        <span class="col-2 q-pl-xs"> План:</span>
        <span class="col-8 q-pl-md">
          {{ formatDateString(props.row.raw.started_plan) }} -
          {{ formatDateString(props.row.raw.finished_plan) }}
        </span>
      </div>
      <div v-if="props.row.raw.started_fact" class="tooltip-text q-mb-xs row">
        <span class="col-2 flex flex-center">
          <div
            v-if="props.row.raw.finished_fact"
            class="tooltip-avatar tooltip-avatar-fact"
          />
          <div v-else class="tooltip-avatar tooltip-avatar-fact-future" />
        </span>
        <span class="col-2 q-pl-xs">Факт:</span>
        <span class="col-8 q-pl-md">
          {{ formatDateString(props.row.raw.started_fact) }} -
          {{ formatDateString(props.row.raw.finished_fact) }}
        </span>
      </div>
      <div v-if="props.row.raw.started_predict" class="tooltip-text row">
        <span class="col-2 flex flex-center">
          <div class="tooltip-avatar tooltip-avatar-predict" />
        </span>
        <span class="col-2 q-pl-xs">Прогноз:</span>
        <span class="col-8 q-pl-md">
          {{ formatDateString(props.row.raw.started_predict) }} -
          {{ formatDateString(props.row.raw.finished_predict) }}
        </span>
      </div>
    </div>
  </q-tooltip>
</template>

<script setup lang="ts">
import { formatDateString } from 'src/common/formatDate';
import { SerafimaGanttChartRow } from 'src/components/serafimaGantt/models';

const props = defineProps<{
  row: SerafimaGanttChartRow;
}>();
</script>

<style scoped lang="scss">
.tooltip-wrapper {
  border-radius: 12px;
  overflow: hidden;
  padding: 12px;
}
.tooltip-title {
  font-size: 14px;
  line-height: 20px;
  color: $primary;
  font-weight: 500;
}
.tooltip-body {
  width: 300px;
}
.tooltip-text {
  font-size: 13px;
  line-height: 20px;
  color: $secondary;
  font-weight: 400;
}
.tooltip-line {
  margin: 12px 0;
  width: 100%;
  border: 1px solid $stroke;
}
.tooltip-avatar {
  display: inline-block;
  width: 32px;
  height: 16px;
  border-radius: 4px;
}
.tooltip-avatar-plan {
  background-color: rgba($gantt-plan, 0.9);
}
.tooltip-avatar-fact {
  background-color: rgba($gantt-fact, 0.9);
}
.tooltip-avatar-fact-future {
  background-color: rgba($gantt-predict, 0.9);
}
.tooltip-avatar-predict {
  border: 1px dashed $gantt-predict;
}
</style>
