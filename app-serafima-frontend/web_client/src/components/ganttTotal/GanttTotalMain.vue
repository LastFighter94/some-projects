<template>
  <!-- BODY -->
  <GanttCoreLoading v-if="isLoading" :style="{ bottom: 0 }" />
  <NoData v-if="!isLoading && isEmptyData" />

  <SerafimaGanttMain
    v-if="visibleRows.length"
    :rows="visibleRows"
    :chartStart="headerParams.from"
    :chartEnd="headerParams.to"
    :zoom="headerParams.zoom"
    @clickToRow="onClickRow"
    @clickToDate="scrollToBar($event?.id)"
  />

  <!-- HEADER -->
  <TeleportTarget to="#page-header">
    <GanttTotalHeader v-model="headerParams" title="График реализации проекта">
      <template #actions></template>
    </GanttTotalHeader>
  </TeleportTarget>
</template>

<script setup lang="ts">
import { GanttItem, ProjectCard } from 'src/api/models';
import { fetchBoards, fetchGanttTree } from 'src/api/api';
import { computed, ref, watch } from 'vue';
import { sortItemsByParentChild } from 'src/components/ganttCore/ganttHandler';
import { useSerafimaGantt } from 'src/components/serafimaGantt/useSerafimaGantt';
import {
  SerafimaGanttRow,
  Precision,
} from 'src/components/serafimaGantt/models';

const props = defineProps<{
  projectName: string;
  projectId: number;
}>();

const headerParams = ref({
  monitoring: '',
  zoom: '' as Precision,
  from: '',
  to: '',
});

const isLoading = ref(true);
const isError = ref(false);

const ganttData = ref<Array<GanttItem>>([]);

const isEmptyData = computed(() => !ganttData.value?.length);

const { getGanttRow, scrollToBar, getVisibleRows, rowState } =
  useSerafimaGantt();

const rows = computed<Array<SerafimaGanttRow>>(() => {
  const copyData = JSON.parse(JSON.stringify(ganttData.value));
  const sortedData = sortItemsByParentChild(copyData);
  return sortedData.map((item) => {
    const row = getGanttRow(item);
    const state = rowState.value?.[row.id];
    row.meta.expanded = state?.expanded ?? false;
    row.meta.haveChildren = !!(state?.haveChildren ?? true);
    return row;
  });
});

const visibleRows = computed<Array<SerafimaGanttRow>>(() =>
  getVisibleRows(rows.value),
);

async function fetchData(fetchParams: Parameters<typeof fetchGanttTree>[0]) {
  let result: GanttItem[] = [];

  isLoading.value = true;

  try {
    const response = await fetchGanttTree(fetchParams);
    result = response.gantt_items;
  } catch (error) {
    isError.value = true;
  } finally {
    isLoading.value = false;
  }

  return result;
}

async function fetchProjectCards() {
  let result: ProjectCard[] = [];

  isLoading.value = true;

  try {
    const response = await fetchBoards(props.projectId);
    result = response.projects;
  } catch (error) {
    isError.value = true;
    console.error(error);
  } finally {
    isLoading.value = false;
  }

  return result;
}

async function fetchChildren(id: string) {
  const fetchParams = {
    node_id: +id,
    max_level: 6,
    monitoring: headerParams.value.monitoring,
  };
  return await fetchData(fetchParams);
}

async function fetchRoot() {
  const fetchParams = {
    invest_project_id: props.projectId,
    max_level: 2,
    monitoring: headerParams.value.monitoring,
  };
  const ganttRaw = await fetchData(fetchParams);

  // устанавливаем дефолтные значения
  rowState.value = {};

  // фильтр по проектам с доски
  const projectCards = await fetchProjectCards();
  const projectNames = projectCards.map((el) => el.name);

  ganttData.value = ganttRaw.filter(
    (el) => projectNames.includes(el.operation_name) || el.level !== 2,
  );

  // открыть первый уровень
  ganttData.value.forEach((el) => {
    if (el.level === 1) {
      rowState.value[el.id] = { expanded: true, haveChildren: true };
    }
  });
}

async function onClickRow(row: SerafimaGanttRow) {
  const currentExpanded = row.meta.expanded;
  let currentChildren = row.meta.haveChildren;
  const findChildren = ganttData.value.find((el) => +el.parent_id === +row.id);
  if (!currentExpanded && currentChildren && !findChildren) {
    const children = await fetchChildren(row.id);
    const ganttIDs = ganttData.value.map((el) => el.id);
    const newItems = children.filter((el) => !ganttIDs.includes(el.id));
    ganttData.value.push(...newItems);
    currentChildren = !!newItems.length;
  }
  rowState.value[row.id] = {
    expanded: !currentExpanded,
    haveChildren: !!currentChildren,
  };
}

const needFetchRootKey = computed(() => {
  const keys = [headerParams.value.monitoring, props.projectName];

  return keys.every((el) => !!el) ? keys.join(' && ') : '';
});

watch(needFetchRootKey, async (fetchKey) => {
  if (fetchKey) {
    fetchRoot();
  }
});
</script>

<style scoped lang="scss"></style>
