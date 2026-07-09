<template>
  <RightDialogPanel :modelValue="props.isOpenDocumentSideBar">
    <DialogWindow :title="props.documentSideBarType" @close="emit('close')">
      <template
        v-if="props.documentSideBarType !== DocumentSideBarType.addDocument"
      >
        <template v-if="props.camundaFactItem?.camunda_docs">
          <div class="files">
            <q-checkbox
              v-for="(camunda_doc, index) in props.camundaFactItem.camunda_docs"
              v-model:model-value="selectedFiles"
              :key="index"
              :val="camunda_doc.id"
              color="accent"
            >
              <div class="q-pa-sm">
                {{ camunda_doc.actual_uploaded_file_name }}
              </div>
            </q-checkbox>
          </div>
        </template>
      </template>
      <div class="flex justify-between q-mt-auto full-width">
        <q-checkbox
          v-model="selectAll"
          color="accent"
          v-if="props.documentSideBarType !== DocumentSideBarType.addDocument"
        >
          <div class="q-pa-sm">
            {{ !selectAll ? 'Выбрать все' : 'Отменить выбор' }}
          </div>
        </q-checkbox>
        <div class="self-end full-width q-pa-sm custom-form-style">
          <q-form @submit="documentAction" class="q-gutter-y-md">
            <q-file
              outlined
              v-model="file"
              name="file"
              :label="multipleFiles ? 'Файлы' : 'Файл'"
              :multiple="multipleFiles"
              color="accent"
              :max-files="
                props.documentSideBarType === DocumentSideBarType.addDocument
                  ? undefined
                  : selectedFiles.length
              "
            >
              <template v-slot:prepend>
                <q-icon name="attach_file" />
              </template>
              <template v-slot:append v-if="file">
                <q-icon
                  name="close"
                  color="tertiary"
                  class="cursor-pointer"
                  size="18px"
                  @click.stop.prevent="file = null"
                />
              </template>
            </q-file>

            <ser-submit-button
              :loading="isSubmitting"
              :label="
                props.documentSideBarType === DocumentSideBarType.addDocument
                  ? 'Отправить'
                  : 'Заменить'
              "
            />
          </q-form>
        </div>
      </div>
    </DialogWindow>
  </RightDialogPanel>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { DocumentSideBarType } from 'components/calendar/models';
import { CamundaCalendarFactData, CamundaDoc } from 'src/api/calendar/models';
import {
  createDocument,
  replaceDocsByIds,
  updateDocument,
  // updateDocuments,
} from 'src/api/calendar/api';
import { useNotify } from 'src/composables/useNotify';

const emit = defineEmits(['close']);

const props = defineProps<{
  isOpenDocumentSideBar: boolean;
  documentSideBarType: (typeof DocumentSideBarType)[keyof typeof DocumentSideBarType];
  camundaFactItem: CamundaCalendarFactData | null;
  camundaDocItem: CamundaDoc | null;
}>();

const file = ref(null);
const selectAll = ref(false);
const isSubmitting = ref(false);
const selectedFiles = ref<number[]>([]);
const { notifyError, notifySuccess } = useNotify();

const multipleFiles = computed(
  () =>
    selectedFiles.value.length > 1 ||
    props.documentSideBarType === DocumentSideBarType.addDocument,
);

const notifyAndReload = (message: string) => {
  notifySuccess(message);
  window.location.reload();
};

const documentAction = async () => {
  isSubmitting.value = true;
  if (props.documentSideBarType === DocumentSideBarType.addDocument) {
    try {
      await createDocument(file.value, props.camundaFactItem?.id ?? 0);
      notifyAndReload('Документ создан!');
      emit('close');
    } catch (e) {
      notifyError(e, 'Ошибка с созданием документа');
    }
  } else {
    if (!multipleFiles.value) {
      try {
        await updateDocument(file.value, selectedFiles.value[0]);
        notifyAndReload('Документ заменен!');
        emit('close');
      } catch (e) {
        notifyError(e, 'Ошибка с заменой документа');
      }
    }

    if (multipleFiles.value) {
      try {
        await replaceDocsByIds(file.value, selectedFiles.value ?? 0);
        notifyAndReload('Документы заменены!');
        emit('close');
      } catch (e) {
        notifyError(e, 'Ошибка с заменой документов');
      }
    }
  }
  isSubmitting.value = false;
};

watch(
  selectAll,
  (nVal) => {
    if (nVal) {
      props.camundaFactItem?.camunda_docs.forEach((camundaDoc) => {
        selectedFiles.value.push(camundaDoc.id);
      });
    } else {
      selectedFiles.value = [];
    }
  },
  { deep: true },
);
</script>

<style>
.files {
  max-height: 580px;
  overflow: auto;
  word-break: break-all;
}
</style>
