<template>
  <DialogWindow
    title="Поручение"
    :disableClose="disableClose"
    @close="emit('close')"
  >
    <AssignmentsCardView
      v-if="currentAssignment && currentWindow === 'item'"
      :assignment="currentAssignment"
      show-create-children
      @createChildAssignment="handleCreateChildAssignment"
      @close="emit('close')"
      @updateItem="onUpdateItem"
    />
    <template v-if="currentWindow === 'create'">
      <AssignmentsChildrenCreateForm
        v-if="currentAssignment"
        :parentAssignment="currentAssignment"
        @submitStart="disableClose = true"
        @submitFinish="disableClose = false"
        @create="onCreateAssignment"
      />
    </template>
  </DialogWindow>
</template>

<script setup lang="ts">
import { watch, ref } from 'vue';
import {
  AssignmentItem,
  AssignmentItemRaw,
} from 'src/modules/assignments/types';
import { prepareAssignment } from './helpers/prepareAssignment';
import { useRefAssignmentsStore } from './store/assignmentsStore';

const { currentWindow, currentAssignment, openWindow } =
  useRefAssignmentsStore();

const emit = defineEmits(['close', 'updateItem']);

const props = defineProps<{
  assignmentRaw: AssignmentItemRaw;
}>();

const disableClose = ref(false);

const handleCreateChildAssignment = (parentAssignment: AssignmentItem) => {
  currentAssignment.value = parentAssignment;
  currentWindow.value = 'create';
};

async function onUpdateItem(response: AssignmentItemRaw) {
  if (currentAssignment.value?.id === response.id) {
    currentAssignment.value = prepareAssignment(response);
  }
  emit('updateItem', response);
}

async function onCreateAssignment(response: AssignmentItemRaw) {
  if (currentAssignment.value) {
    openWindow('item', currentAssignment.value);
  }
  onUpdateItem(response);
}

watch(
  () => props.assignmentRaw,
  () => {
    const assignment = prepareAssignment(props.assignmentRaw);
    openWindow('item', assignment);
  },
  { immediate: true },
);
</script>

<style lang="scss"></style>
