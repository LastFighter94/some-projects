<template>
  <!-- BODY -->
  <GanttCoreLoading v-if="isLoading" />

  <SerafimaGanttMain
    v-if="!isLoading && !isEmptyData"
    :rows="visibleRows"
    :chartStart="headerParams.from"
    :chartEnd="headerParams.to"
    :zoom="headerParams.zoom"
    @clickToDate="scrollToBar($event?.id)"
    @clickToRow="toggleExpanded"
    @clickToBar="onClickBar"
  />

  <NoData v-if="!isLoading && isEmptyData" />

  <!-- DIALOG -->
  <RightDialogPanel :modelValue="!!typeDialog" persistent @close="closeDialog">
    <EntriesWindow
      v-if="activeItem"
      :gant-item="activeItem"
      :type="typeDialog"
      :project_code="projectCode"
      :mvz_code="mvzCode"
      @close="closeDialog"
    />
  </RightDialogPanel>

  <!-- HEADER -->
  <TeleportTarget to="#page-header">
    <GanttHeader :rangeLimit="rangeLimit" v-model="headerParams">
      <template #actions>
        <GanttHeaderActions
          :count-message="0"
          :count-task="0"
          @open-task="openRootDialog('task')"
          @open-message="openRootDialog('message')"
        />
      </template>
    </GanttHeader>
  </TeleportTarget>
</template>

<script setup lang="ts">
import { GanttItem } from 'src/api/models';
import { fetchGanttTree } from 'src/api/api';
import { computed, ref, watch } from 'vue';
import { DateRange } from 'src/components/ganttCore/model';
import { getRange } from 'src/components/kanban/gantt/dataHandler';
import { sortItemsByParentChild } from 'src/components/ganttCore/ganttHandler';
import { useSerafimaGantt } from 'src/components/serafimaGantt/useSerafimaGantt';
import {
  SerafimaGanttRow,
  Precision,
} from 'src/components/serafimaGantt/models';

const props = defineProps<{
  projectCode: string;
  mvzCode: string;
}>();

const isLoading = ref(true);

const isError = ref(false);

const ganttData = ref<Array<GanttItem>>([]);
const isEmptyData = computed(() => !ganttData.value?.length);

const typeDialog = ref<'task' | 'message' | null>(null);
const activeId = ref<number | null>(null);
const activeItem = computed(
  () => ganttData.value.find((el) => el.id === activeId.value) ?? null,
);

const headerParams = ref({
  monitoring: '',
  zoom: 'month' as Precision,
  from: '',
  to: '',
});

const { getGanttRow, scrollToBar, toggleExpanded, getVisibleRows } =
  useSerafimaGantt();

function closeDialog() {
  typeDialog.value = null;
}

const rangeLimit = computed(() => {
  let range: DateRange = { latest: '', earliest: '' };

  if (ganttData.value?.length) {
    range = getRange(ganttData.value);
  }
  return range;
});

const rows = computed<Array<SerafimaGanttRow>>(() => {
  const copyData = JSON.parse(JSON.stringify(ganttData.value));
  const sortedData = sortItemsByParentChild(copyData);
  return sortedData?.map((item) => {
    const row = getGanttRow(item);
    row.meta.haveChildren = !!sortedData.find(
      (el) => +el.parent_id === +item.id,
    );
    return row;
  });
});

const visibleRows = computed<Array<SerafimaGanttRow>>(() =>
  getVisibleRows(rows.value),
);

async function fetchData(monitoring: string) {
  isLoading.value = true;
  try {
    const response = await fetchGanttTree({
      project_code: props.projectCode,
      mvz_code: props.mvzCode,
      monitoring,
    });
    ganttData.value = response.gantt_items;
  } catch (error) {
    isError.value = true;
    console.error(error);
  } finally {
    isLoading.value = false;
  }
}

function onClickBar(row: SerafimaGanttRow) {
  activeId.value = +row.id;
  typeDialog.value = 'task';
}

function openRootDialog(currentTypeDialog: 'task' | 'message') {
  const rootElement = ganttData.value?.find((el) => el.level === 2);
  if (rootElement) {
    activeId.value = rootElement.id;
    typeDialog.value = currentTypeDialog;
  }
}

watch(
  () => headerParams.value.monitoring,
  (monitoring?: string) => {
    if (monitoring) {
      fetchData(monitoring);
    }
  },
  { immediate: true },
);
</script>

<style scoped lang="scss"></style>
