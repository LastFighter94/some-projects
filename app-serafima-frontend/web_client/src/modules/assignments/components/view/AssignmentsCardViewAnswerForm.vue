<template>
  <DragFileWrapper @drop="onDrop">
    <q-form
      class="q-gutter-y-md q-mt-sm relative"
      :disabled="isSubmitting ? true : undefined"
      @submit="emit('submit', form)"
    >
      <ser-textarea
        v-model="form.commentary"
        label="Ответ исполнителя"
        required="Ответ исполнителя обязателен"
        @blur="form.commentary = form.commentary.trim()"
      />
      <ser-file
        v-model="form.files"
        :label="form.files?.length ? `Файлы` : `Добавить файлы`"
        multiple
        use-chips
        append
      />
      <ser-submit-button :loading="isSubmitting" label="Завершить" />
    </q-form>
  </DragFileWrapper>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { AssignmentAnswerFormBody } from 'src/modules/assignments/types';

const emit = defineEmits(['submit']);

defineProps<{
  isSubmitting: boolean;
}>();

const form = ref<AssignmentAnswerFormBody>({
  commentary: '',
  files: [],
});

const onDrop = (droppedFiles: File[]) => {
  form.value.files.push(...droppedFiles);
};
</script>

<style lang="scss"></style>
