<template>
  <div class="full-width full-min-height column">
    <AssignmentBaseCreateForm
      class="q-mt-auto q-mb-md"
      :isSubmitting="isSubmitting"
      @submit="handleCreateAssignment"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useNotify } from 'src/composables/useNotify';
import { createAssignmentFromProject } from 'src/modules/assignments/api';

const emit = defineEmits(['create', 'submitStart', 'submitFinish']);

const props = defineProps<{
  projectCode: string;
  mvzCode: string;
}>();

const { notifyError, notifySuccess } = useNotify();

const isSubmitting = ref(false);

async function handleCreateAssignment(formData: FormData) {
  if (!props.projectCode || !props.mvzCode) {
    notifyError(null, 'Ошибка при создании поручения');
    console.error(
      'Отсутствует код проекта или МВЗ',
      props.projectCode,
      props.mvzCode,
    );
    return;
  }

  formData.append('project_code', props.projectCode);
  formData.append('mvz_code', props.mvzCode);

  try {
    isSubmitting.value = true;
    emit('submitStart');

    const response = await createAssignmentFromProject(formData);
    notifySuccess('Поручение создано');
    emit('create', response);
  } catch (error) {
    notifyError(error, 'Поручение не создано');
  } finally {
    isSubmitting.value = false;
    emit('submitFinish');
  }
}
</script>

<style scoped lang="scss"></style>
