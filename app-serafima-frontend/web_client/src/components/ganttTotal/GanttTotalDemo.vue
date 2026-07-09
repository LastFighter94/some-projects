<template>
  <!-- BODY -->
  <SerafimaGanttMain
    v-if="headerParams.zoom && visibleRows.length"
    :rows="visibleRows"
    :chartStart="headerParams.from"
    :chartEnd="headerParams.to"
    :zoom="headerParams.zoom"
    @clickToRow="onClickRow"
    @clickToDate="scrollToBar($event?.id)"
  />

  <!-- HEADER -->
  <TeleportTarget to="#page-header">
    <GanttTotalHeader v-model="headerParams" title="Демо ганта" />
  </TeleportTarget>
</template>

<script setup lang="ts">
import { GanttItem } from 'src/api/models';
import mockData from 'src/components/ganttTotal/mock.json';
import { computed, ref, watch } from 'vue';
import { sortItemsByParentChild } from 'src/components/ganttCore/ganttHandler';
import { useSerafimaGantt } from 'src/components/serafimaGantt/useSerafimaGantt';
import {
  SerafimaGanttRow,
  Precision,
} from 'src/components/serafimaGantt/models';

const headerParams = ref({
  monitoring: '',
  zoom: 'month' as Precision,
  from: '2024-10-01',
  to: '2026-01-01',
});

const ganttData = ref<Array<GanttItem>>([]);

const { getGanttRow, scrollToBar, getVisibleRows, rowState } =
  useSerafimaGantt();

const rows = computed<Array<SerafimaGanttRow>>(() => {
  const copyData = JSON.parse(JSON.stringify(ganttData.value));
  const sortedData = sortItemsByParentChild(copyData);
  console.log('sortedData', sortedData);
  return sortedData.map((item) => {
    const row = getGanttRow(item);
    const state = rowState.value?.[row.id];
    row.meta.expanded = state?.expanded ?? true;
    row.meta.haveChildren = !!(state?.haveChildren ?? true);
    return row;
  });
});

const visibleRows = computed<Array<SerafimaGanttRow>>(() =>
  getVisibleRows(rows.value),
);

async function onClickRow(row: SerafimaGanttRow) {
  const currentExpanded = row.meta.expanded;
  const currentChildren = row.meta.haveChildren;
  rowState.value[row.id] = {
    expanded: !currentExpanded,
    haveChildren: !!currentChildren,
  };
}

watch(
  () => headerParams.value.monitoring,
  () => {
    ganttData.value = mockData as GanttItem[];
  },
  { immediate: true },
);
</script>

<style scoped lang="scss"></style>
