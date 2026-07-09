<template>
  <div class="serafima-gantt-sidebar" :style="`top: -${sidebarTop}px;`">
    <div
      class="serafima-gantt-sidebar-row"
      v-for="(row, idx) in rows"
      :key="row.id + idx"
      :style="`height: ${rowHeight}px;`"
    >
      <slot name="sidebar-row" :row="row">
        <SerafimaGanttRowLabel
          :row="row"
          :id="row.id"
          :label="row.label"
          :startedDate="row.raw.started_fact || row.raw.started_plan"
          :finishedDate="row.raw.finished_fact || row.raw.finished_plan"
          :level="row.meta.level"
          :isExpanded="row.meta.expanded"
          :isHaveChildren="row.meta.haveChildren"
          :startedDateClass="row.raw.started_fact ? factClasses : ''"
          :finishedDateClass="row.raw.finished_fact ? factClasses : ''"
          @clickToRow="emit('clickToRow', $event)"
          @clickToDate="emit('clickToDate', $event)"
        >
          <template #after-row-label>
            <slot name="after-row-label" :row="row" />
          </template>
        </SerafimaGanttRowLabel>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { SerafimaGanttChartRow } from 'src/components/serafimaGantt/models';

const emit = defineEmits(['clickToRow', 'clickToDate']);

const props = withDefaults(
  defineProps<{
    rows: Array<SerafimaGanttChartRow>;
    rowHeight: number;
    scrollPositionY: number;
  }>(),
  {
    rows: () => [],
  },
);

const sidebarTop = computed(() => {
  const pos =
    Math.floor(props.scrollPositionY / props.rowHeight) * props.rowHeight;
  return props.scrollPositionY - pos;
});

const factClasses = 'text-accent text-weight-semibold';
</script>

<style scoped lang="scss">
.serafima-gantt-sidebar {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
}

.serafima-gantt-sidebar-row {
  border-bottom: 1px solid $stroke;
}
</style>
