<template>
  <DialogWindow
    :title="titleMap[currentWindow]"
    :isShowBack="currentWindow !== 'list'"
    :disableClose="disableClose"
    @close="emit('close')"
    @back="onBack"
  >
    <GridLoader v-if="isLoading" />
    <ErrorData v-if="!isLoading && error" no-main :error />

    <div v-if="!isLoading && !error" class="full-width full-height-calc">
      <template v-if="currentWindow === 'list'">
        <div class="q-my-md">
          <q-btn
            color="accent"
            unelevated
            no-caps
            class="custom-btn"
            label="+ Новое поручение"
            @click="openWindow('create')"
          />
        </div>
        <AssignmentsKanbanList
          :assignments="assignments"
          @showAssignment="openWindow('item', $event)"
        />
      </template>

      <template v-if="currentWindow === 'item'">
        <AssignmentsCardView
          v-if="currentAssignment"
          :assignment="currentAssignment"
          :children="currentChildren"
          show-create-children
          @createChildAssignment="handleCreateChildAssignment"
          @updateItem="handleUpdateItem"
          @close="onBack"
        />
      </template>

      <template v-if="currentWindow === 'create'">
        <AssignmentsChildrenCreateForm
          v-if="currentAssignment"
          :parentAssignment="currentAssignment"
          @submitStart="disableClose = true"
          @submitFinish="disableClose = false"
          @create="onCreateAssignment"
        />
        <AssignmentsKanbanCreateForm
          v-else-if="kanbanItem"
          :project-code="kanbanItem.project_code"
          :mvz-code="kanbanItem.mvz_code"
          @submitStart="disableClose = true"
          @submitFinish="disableClose = false"
          @create="onCreateAssignment"
        />
      </template>
    </div>
  </DialogWindow>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { fetchAssignments } from 'src/modules/assignments/api';
import {
  AssignmentItem,
  AssignmentItemRaw,
} from 'src/modules/assignments/types';
import { useMainStore } from 'src/stores/mainStore';
import { prepareAssignment } from 'src/modules/assignments/helpers/prepareAssignment';
import { ProjectCard } from 'src/api/models';
import { useRefAssignmentsStore } from './store/assignmentsStore';

const props = defineProps<{
  kanbanItem: ProjectCard;
}>();

const emit = defineEmits(['close', 'update:task-count']);

const mainStore = useMainStore();

const titleMap = {
  list: 'Поручения',
  create: 'Создание поручения',
  item: 'Просмотр поручения',
} as const;

const isLoading = ref(true);
const error = ref<unknown | null>(null);
const rawAssignments = ref<AssignmentItemRaw[]>([]);
const rawChildren = ref<Record<string, AssignmentItemRaw[]>>();
const assignments = ref<AssignmentItem[]>([]);
const disableClose = ref(false);

const { currentWindow, currentAssignment, resetState, openWindow } =
  useRefAssignmentsStore();

const currentChildren = computed<AssignmentItem[]>(() => {
  if (!currentAssignment.value?.id) {
    return [];
  }
  const rawArr = rawChildren.value?.[currentAssignment.value.id];
  return rawArr?.map(prepareAssignment) ?? [];
});

function onBack() {
  if (currentWindow.value === 'create' && currentAssignment.value) {
    currentWindow.value = 'item';
  } else {
    openWindow('list');
  }
}

const handleCreateChildAssignment = (assignment: AssignmentItem) => {
  currentAssignment.value = assignment;
  currentWindow.value = 'create';
};

async function loadTasks() {
  try {
    isLoading.value = true;
    const response = await fetchAssignments({
      project_id: props.kanbanItem.id,
    });
    rawAssignments.value =
      response.assignments.map((item) => item.assignment) ?? [];
    rawChildren.value =
      response.assignments.reduce(
        (acc, item) => {
          acc[item.assignment.id] = item.children;
          return acc;
        },
        {} as Record<string, AssignmentItemRaw[]>,
      ) ?? {};
    assignments.value = rawAssignments.value.map(prepareAssignment);
    emit('update:task-count', assignments.value.length);
  } catch (fetchError) {
    error.value = fetchError;
  } finally {
    isLoading.value = false;
  }
}

function handleUpdateItem(item: AssignmentItemRaw) {
  rawAssignments.value = rawAssignments.value.map((row) =>
    row.id === item.id ? item : row,
  );
  assignments.value = rawAssignments.value.map(prepareAssignment);
  if (currentAssignment.value) {
    currentAssignment.value = prepareAssignment(item);
  }
  // update children
  if (item.parent_assignment_id && rawChildren.value) {
    rawChildren.value[item.parent_assignment_id] = rawChildren.value[
      item.parent_assignment_id
    ].map((row) => (row.id === item.id ? item : row));
  }
}

async function onCreateAssignment() {
  currentAssignment.value = null;
  currentWindow.value = 'list';
  await loadTasks();
}

onMounted(async () => {
  resetState();

  try {
    await mainStore.loadResponsibleUsers();
  } catch (fetchError) {
    console.error(fetchError);
  }
  await loadTasks();
});
</script>

<style scoped lang="scss">
.full-height-calc {
  height: calc(100% - 12px);
}

.custom-btn {
  width: 100%;
  border-radius: 8px;
  font-size: 14px;
  padding: 10px 16px;
}
</style>
