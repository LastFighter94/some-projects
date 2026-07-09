<template>
  <!-- BODY -->
  <GanttCoreLoading v-if="isLoading" :style="{ bottom: 0 }" />
  <NoData v-if="!isLoading && isEmptyData" />

  <!-- <pre style="font-size: 10px">{{ rows }}</pre> -->
  <SerafimaGanttMain
    v-if="visibleRows.length"
    :rows="visibleRows"
    :chartStart="headerParams.from"
    :chartEnd="headerParams.to"
    :zoom="headerParams.zoom"
    @clickToRow="onClickRow"
    @clickToDate="scrollToBar($event?.id)"
  >
    <template #after-row-label="{ row, settings }">
      <slot name="after-row-label" :row="row">
        <SerafimaGanttCompareRowLabelTooltipTwo
          v-if="settings.view === '2bars'"
          :row="row"
        />
        <SerafimaGanttCompareRowLabelTooltipOne
          v-if="settings.view === '1bar'"
          :row="row"
        />
      </slot>
    </template>
    <template #bar="{ row, chart, label, settings }">
      <SerafimaGanttCompareRowBarOne
        v-if="settings.view === '1bar'"
        :row="row"
        :chart="chart"
        :label="label"
        :showLead="headerParams.lead"
        @click="openDelayReason(row.id)"
      />
      <SerafimaGanttCompareRowBarTwo
        v-if="settings.view === '2bars'"
        :row="row"
        :chart="chart"
        :label="label"
        :showLead="headerParams.lead"
        @click="openDelayReason(row.id)"
      />
    </template>
  </SerafimaGanttMain>

  <!-- DIALOG -->
  <RightDialogPanel :modelValue="!!typeDialog" @close="typeDialog = null">
    <DelayReasonWindow
      v-if="typeDialog === 'delayReason'"
      :id="activeItem?.id"
      :name="activeItem?.operation_name"
      :parent="parentItem?.operation_name"
      @close="typeDialog = null"
    />
  </RightDialogPanel>

  <!-- HEADER -->
  <TeleportTarget to="#page-header">
    <GanttCompareHeader v-model="headerParams" title="График инвестанализа">
      <template #actions></template>
    </GanttCompareHeader>
  </TeleportTarget>
</template>

<script setup lang="ts">
import { GanttItem, ProjectCard } from 'src/api/models';
import { fetchBoards, fetchGanttTree } from 'src/api/api';
import { computed, ref, watch } from 'vue';
import { sortItemsByParentChild } from 'src/components/ganttCore/ganttHandler';
import { filterByDelay } from 'src/components/ganttCompare/dataHandler';
import { useSerafimaGantt } from 'src/components/serafimaGantt/useSerafimaGantt';
import {
  SerafimaGanttRow,
  Precision,
} from 'src/components/serafimaGantt/models';
import { GanttItemWithCompare } from './model';

const props = defineProps<{
  projectName: string;
  projectId: number;
}>();

const headerParams = ref({
  monitoring: '',
  monitoring2: '',
  zoom: 'month' as Precision,
  from: '',
  to: '',
  lead: false,
});

const {
  getGanttRowMeta,
  getMinDate,
  getMaxDate,
  scrollToBar,
  getVisibleRows,
  rowState,
} = useSerafimaGantt();

const isLoading = ref(true);
const isError = ref(false);

const ganttData = ref<Array<GanttItem>>([]);
const loadingChildren: Array<string> = [];
const typeDialog = ref<'delayReason' | null>(null);
const activeItem = ref<GanttItem | null>(null);
const parentItem = computed<GanttItem | null>(
  () =>
    ganttData.value.find((el) => el.id === activeItem.value?.parent_id) ?? null,
);

const isEmptyData = computed(() => !ganttData.value?.length);

function getGanttRow(item: GanttItemWithCompare) {
  const begin =
    getMinDate(item.started_plan, item.compare_started_fact ?? '') ?? '';
  const end =
    getMaxDate(item.finished_plan, item.compare_finished_fact ?? '') ?? '';

  const meta = getGanttRowMeta(item);

  return {
    id: String(item.id),
    begin,
    end,
    label: item.operation_name,
    raw: item,
    meta,
  };
}

const rows = computed<Array<SerafimaGanttRow>>(() => {
  const copyData = JSON.parse(JSON.stringify(ganttData.value));
  const ganttDelayData = filterByDelay(copyData, headerParams.value.lead);
  const sortedData = sortItemsByParentChild(ganttDelayData);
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

function getGanttItemById(id: string) {
  return ganttData.value.find((el) => el.id === +id) ?? null;
}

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

function mergeMonitoringItems(ganttItemsAll: GanttItem[]) {
  const ganttByMainMonitoring = ganttItemsAll.filter(
    (el) => el.monitoring === headerParams.value.monitoring,
  );
  const ganttBySecondMonitoring = ganttItemsAll.filter(
    (el) => el.monitoring === headerParams.value.monitoring2,
  );

  return ganttByMainMonitoring.map((item) => {
    const compare = ganttBySecondMonitoring.find(
      (el) => el.operation_name === item.operation_name,
    );

    return {
      ...item,
      compare_monitoring: compare?.monitoring,
      compare_started_fact: compare?.started_fact,
      compare_finished_fact: compare?.finished_fact,
    };
  });
}

async function fetchChildren(id: string) {
  const fetchParams = {
    node_id: +id,
    max_level: 5,
    monitoring: headerParams.value.monitoring,
    comparison_monitoring: headerParams.value.monitoring2,
  };
  return await fetchData(fetchParams);
}

function closeLevelTwo() {
  ganttData.value.forEach((el) => {
    if (el.level === 2) {
      const currentState = rowState.value[el.id] || {
        expanded: false,
        haveChildren: true,
      };
      currentState.expanded = false;
      rowState.value[el.id] = currentState;
    }
  });
}

async function onClickRow(row: SerafimaGanttRow) {
  const id = String(row.id);
  const item = ganttData.value.find((el) => el.id === +id);
  const ganttIDs = ganttData.value.map((el) => el.id);

  const currentExpanded = row.meta.expanded;
  let currentChildren = row.meta.haveChildren;

  if (item && item.level === 2 && !loadingChildren.includes(id)) {
    const children = await fetchChildren(id);
    if (children.length) {
      closeLevelTwo();
      loadingChildren.push(id);
      const mergedChildren = mergeMonitoringItems(children);
      const newItems = mergedChildren.filter((el) => !ganttIDs.includes(el.id));
      ganttData.value.push(...newItems);

      // close level three
      newItems.forEach((el) => {
        if (el.level === 3) {
          rowState.value[el.id] = {
            expanded: false,
            haveChildren: true,
          };
        }
      });
    }
    currentChildren = !!children.length;
  }

  const findChildren = ganttData.value.find((el) => +el.parent_id === +row.id);
  currentChildren = !!findChildren;

  rowState.value[id] = {
    expanded: !currentExpanded,
    haveChildren: !!currentChildren,
  };
}

function openDelayReason(id: string) {
  const ganttItem = getGanttItemById(id);
  if (!ganttItem) {
    return;
  }
  typeDialog.value = 'delayReason';
  activeItem.value = ganttItem;
}

async function fetchRoot() {
  const fetchParams = {
    invest_project_id: props.projectId,
    max_level: 2,
    monitoring: headerParams.value.monitoring,
    comparison_monitoring: headerParams.value.monitoring2,
  };
  const ganttRaw = await fetchData(fetchParams);

  if (ganttRaw.length === 0) {
    ganttData.value = [];
    return;
  }

  // устанавливаем дефолтные значения
  rowState.value = {};
  loadingChildren.length = 0;

  // фильтр по проектам с доски
  const projectCards = await fetchProjectCards();
  const projectNames = projectCards.map((el) => el.name);

  const GanttByBoard = ganttRaw.filter(
    (el) => projectNames.includes(el.operation_name) || el.level !== 2,
  );

  ganttData.value = mergeMonitoringItems(GanttByBoard);

  // открыть первый уровень
  ganttData.value.forEach((el) => {
    if (el.level === 1) {
      rowState.value[el.id] = { expanded: true, haveChildren: true };
    }
  });
}

const needFetchRootKey = computed(() => {
  const keys = [
    headerParams.value.monitoring,
    headerParams.value.monitoring2,
    props.projectName,
  ];

  return keys.every((el) => !!el) ? keys.join(' && ') : '';
});

watch(needFetchRootKey, async (fetchKey) => {
  if (fetchKey) {
    fetchRoot();
  }
});
</script>

<style scoped lang="scss"></style>
