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
import { createAssignmentFrom } from 'src/modules/assignments/api';

const emit = defineEmits(['create', 'submitStart', 'submitFinish', 'back']);

const props = defineProps<{
  message_id: number;
}>();

const { notifyError, notifySuccess } = useNotify();

const isSubmitting = ref(false);

async function handleCreateAssignment(formData: FormData) {
  if (!props.message_id) {
    notifyError(null, 'Ошибка при создании поручения');
    console.error('Отсутствует код сообщения', props.message_id);
    return;
  }

  formData.append('message_id', String(props.message_id));

  try {
    isSubmitting.value = true;
    emit('submitStart');

    const response = await createAssignmentFrom('message', formData);
    notifySuccess('Поручение создано');
    emit('create', response);
    emit('back');
  } catch (error) {
    notifyError(error, 'Поручение не создано');
  } finally {
    isSubmitting.value = false;
    emit('submitFinish');
  }
}
</script>

<style scoped lang="scss"></style>
