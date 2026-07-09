<template>
  <div class="flex justify-between q-mt-auto full-width">
    <div
      class="self-end full-width q-pa-sm custom-form-style"
      @dragover.prevent="dragFile = true"
      @dragleave="onDragLeave"
    >
      <q-form
        @submit="createTask"
        class="q-gutter-y-md"
        :disabled="isSubmitting ? true : undefined"
      >
        <SelectOneUser v-model="user" />

        <ser-input
          v-model="form.title"
          label="Тема поручения"
          required="Тема поручения обязательна"
        />
        <ser-textarea
          v-model="form.content"
          label="Текст поручения"
          required="Текст поручения обязателен"
        />
        <!-- Date -->
        <ser-input-date
          v-model="form.control_date"
          label="Срок исполнения"
          :date-options="limitDateSelect"
          required
        />

        <q-checkbox
          v-model="form.is_urgent"
          color="accent"
          label="Срочное поручение"
          :class="{ 'text-weight-semibold': form.is_urgent }"
        />

        <EntriesTaskFormFile v-model="form.files" v-model:drop="dragFile" />

        <ser-submit-button :loading="isSubmitting" />
      </q-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import dayjs from 'dayjs';
import { useNotify } from 'src/composables/useNotify';
import { GanttItem, ProjectCard } from 'src/api/models';
import {
  createAssignment,
  buildUrlAssignmentFromOperations,
  buildUrlAssignmentFromProject,
  buildUrlAssignmentFromMessage,
} from 'src/api/pneumatic/api';
import { ResponsibleUser } from 'src/api/responsibleUsers/models';
import { AssignmentBody } from 'src/api/pneumatic/models';

const emit = defineEmits([
  'create',
  'close',
  'back',
  'submitStart',
  'submitFinish',
]);

const props = defineProps<{
  gantItem?: GanttItem;
  project_code?: string;
  mvz_code?: string;
  kanbanItem?: ProjectCard;
  message_id?: number;
}>();

const { notifyError, notifySuccess } = useNotify();

const user = ref<ResponsibleUser | null>(null);

const form = ref<AssignmentBody>({
  title: '',
  content: '',
  responsibles: [],
  control_date: '',
  is_urgent: false,
  status: 'opened',
  files: [],
});

const dragFile = ref(false);
const isSubmitting = ref(false);

const submitForm = computed<AssignmentBody>(() => ({
  ...form.value,
  control_date: dayjs(form.value.control_date, 'DD.MM.YYYY').format(
    'YYYY-MM-DD',
  ),
  responsibles: user.value?.work_email ? [user.value?.work_email] : [],
}));

const isLoading = ref(false);

function onDragLeave(event: DragEvent) {
  if (
    !event.relatedTarget ||
    !(event.currentTarget instanceof HTMLElement) ||
    !event?.currentTarget?.contains(event.relatedTarget as Node)
  ) {
    dragFile.value = false;
  }
}

function limitDateSelect(date: string): boolean {
  return date > dayjs().format('YYYY/MM/DD');
}

async function createTask() {
  if (!user.value) {
    notifyError(null, 'Не выбран пользователь');
    return;
  }
  let fullURL;

  isLoading.value = true;
  isSubmitting.value = true;

  const formData = new FormData();
  formData.append('title', submitForm.value.title);
  formData.append('content', submitForm.value.content);
  formData.append('control_date', submitForm.value.control_date);
  formData.append('is_urgent', String(submitForm.value.is_urgent));
  formData.append('status', submitForm.value.status);
  submitForm.value.responsibles.forEach((responsible) => {
    formData.append('responsibles', responsible);
  });
  submitForm.value.files?.forEach((file) =>
    formData.append('file', file, file.name),
  );

  if (props.gantItem && props.mvz_code && props.project_code) {
    fullURL = buildUrlAssignmentFromOperations();
    formData.append('gant_operation_id', String(props.gantItem.id));
    formData.append('project_code', props.project_code);
    formData.append('mvz_code', props.mvz_code);
    formData.append('operation_name', props.gantItem.operation_name);
  }

  if (props.kanbanItem) {
    fullURL = buildUrlAssignmentFromProject();

    formData.append('project_code', props.kanbanItem.project_code);
    formData.append('mvz_code', props.kanbanItem.mvz_code);
  }

  if (props.message_id) {
    fullURL = buildUrlAssignmentFromMessage();

    formData.append('message_id', String(props.message_id));
  }

  if (!fullURL) {
    console.warn('Не сформирован URL');
    return;
  }

  try {
    emit('submitStart');
    await createAssignment(fullURL, formData);
    notifySuccess('Поручение создано');

    emit('create');
    emit('back');
  } catch (error) {
    console.log(error);
    notifyError(error, 'Поручение не создано');
  } finally {
    isLoading.value = false;
    isSubmitting.value = false;
    emit('submitFinish');
  }
}
</script>

<style lang="scss">
.custom-form-style {
  .q-field--filled .q-field__control:before {
    background-color: transparent;
  }
}
</style>
<style scoped lang="scss">
.custom-btn {
  width: 100%;
}
</style>
