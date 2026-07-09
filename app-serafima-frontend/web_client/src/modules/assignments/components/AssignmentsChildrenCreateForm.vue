<template>
  <div class="full-width full-min-height column no-wrap">
    <div v-if="props.parentAssignment" class="q-mb-md">
      <div class="font-size-14 text-tertiary text-weight-semibold q-mb-sm">
        Родительское поручение
      </div>
      <AssignmentsCardViewItemCollapsible
        :assignment="props.parentAssignment"
      />
    </div>

    <AssignmentBaseCreateForm
      class="q-mt-auto q-mb-md"
      :isSubmitting="isSubmitting"
      :limitDate="limitDate"
      @submit="handleCreateAssignment"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useNotify } from 'src/composables/useNotify';
import { createAssignmentFrom } from 'src/modules/assignments/api';
import { AssignmentItem } from '../types';

type OperationType = 'project' | 'message' | 'operation' | null;

const emit = defineEmits(['create', 'submitStart', 'submitFinish', 'close']);

const props = defineProps<{
  parentAssignment: AssignmentItem;
}>();

const { notifyError, notifySuccess } = useNotify();

const isSubmitting = ref(false);

const limitDate = computed(() =>
  props.parentAssignment?.controlDate
    ? props.parentAssignment.controlDate.replaceAll('-', '/')
    : '',
);

function getOperationType(assignment: AssignmentItem): OperationType {
  const { operation } = assignment;
  if (!operation) {
    return null;
  }

  if (
    operation.gant_operation_id &&
    operation.project_code &&
    operation.mvz_code &&
    operation.operation_name
  ) {
    return 'operation';
  }
  if (assignment.message_id) {
    return 'message';
  }
  if (operation.project_code && operation.mvz_code) {
    return 'project';
  }

  return null;
}

const operationType = computed(() => getOperationType(props.parentAssignment));

async function handleCreateAssignment(formData: FormData) {
  const { operation } = props.parentAssignment;
  const type = getOperationType(props.parentAssignment);

  if (!operation || !type) {
    notifyError(null, 'Ошибка при создании поручения');
    console.error('Отсутствует операция родительского поручения');
    return;
  }

  if (type === 'operation') {
    formData.append('gant_operation_id', String(operation.gant_operation_id));
    formData.append('project_code', operation.project_code);
    formData.append('mvz_code', operation.mvz_code);
    formData.append('operation_name', operation.operation_name);
  } else if (type === 'message') {
    formData.append('message_id', String(props.parentAssignment.message_id));
  } else if (type === 'project') {
    formData.append('project_code', operation.project_code);
    formData.append('mvz_code', operation.mvz_code);
  }

  formData.append('parent_assignment_id', String(props.parentAssignment.id));

  try {
    isSubmitting.value = true;
    emit('submitStart');

    const response = await createAssignmentFrom(type, formData);
    notifySuccess('Поручение создано');
    emit('create', response);
  } catch (error) {
    notifyError(error, 'Поручение не создано');
  } finally {
    isSubmitting.value = false;
    emit('submitFinish');
  }
}

watch(
  () => props.parentAssignment,
  (newValue: AssignmentItem) => {
    if (newValue) {
      if (!operationType.value) {
        notifyError(null, 'Отсутвует операция родительского поручения');
        emit('close');
      }
    }
  },
  { immediate: true },
);
</script>

<style scoped lang="scss"></style>
