<template>
  <DragFileWrapper @drop="onDrop">
    <q-form
      @submit="createTask"
      class="q-gutter-y-md"
      :disabled="props.isSubmitting ? true : undefined"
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

      <ser-file
        v-model="form.files"
        :label="form.files?.length ? `Файлы` : `Добавить файлы`"
        multiple
        use-chips
        append
      />

      <ser-submit-button :loading="isSubmitting" label="Создать поручение" />
    </q-form>
  </DragFileWrapper>
</template>

<script setup lang="ts">
import dayjs from 'dayjs';
import { ref, computed } from 'vue';
import { ResponsibleUser } from 'src/api/responsibleUsers/models';
import { AssignmentFormBody } from 'src/modules/assignments/types';

const emit = defineEmits(['submit']);

const props = withDefaults(
  defineProps<{
    isSubmitting: boolean;
    limitDate?: string;
  }>(),
  {
    isSubmitting: false,
  },
);

const user = ref<ResponsibleUser | null>(null);

const form = ref<AssignmentFormBody>({
  title: '',
  content: '',
  responsibles: [],
  control_date: '',
  is_urgent: false,
  status: 'opened',
  files: [],
});

const submitForm = computed<AssignmentFormBody>(() => ({
  ...form.value,
  control_date: dayjs(form.value.control_date, 'DD.MM.YYYY').format(
    'YYYY-MM-DD',
  ),
  responsibles: user.value?.work_email ? [user.value?.work_email] : [],
}));

function limitDateSelect(date: string): boolean {
  const isAfter = date > dayjs().format('YYYY/MM/DD');
  const isBefore = props.limitDate ? date <= props.limitDate : true;
  return isBefore && isAfter;
}

async function createTask() {
  // Create data form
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

  // submit form data
  emit('submit', formData, submitForm.value);
}

const onDrop = (droppedFiles: File[]) => {
  form.value.files = form.value.files?.length ? form.value.files : [];
  form.value.files.push(...droppedFiles);
};
</script>

<style lang="scss">
.custom-form-style {
  .q-field--filled .q-field__control:before {
    background-color: transparent;
  }
}
</style>
