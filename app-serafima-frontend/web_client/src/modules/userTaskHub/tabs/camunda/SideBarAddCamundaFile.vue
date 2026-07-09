<template>
  <RightDialogPanel :modelValue="props.isModalOpen">
    <DialogWindow
      :title="'Ответить на поручение'"
      @close="emit('close')"
      v-if="['load file', 'load link'].includes(props.sideBarAction)"
    >
      <p>Название процесса: {{ currentCamundaRow.title }}</p>
      <p>Дата выполнения: {{ currentCamundaRow.file_creation_date }}</p>
      <p>Плановая дата: {{ currentCamundaRow.completion_date }}</p>
      <div class="flex justify-between q-mt-auto full-width">
        <div class="self-end full-width q-pa-sm custom-form-style">
          <q-form
            @submit="uploadFile"
            class="q-gutter-y-md"
            v-if="props.sideBarAction === 'load file'"
          >
            <q-file
              outlined
              v-model="file"
              multiple
              name="file"
              label="Файл"
              color="accent"
              class="q-mb-sm"
              :error="!fileValidationStatus"
            >
              <template v-slot:hint> {{ fileValidationErrorText }} </template>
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
              :loading="isFileLoading"
              :disabled="!fileValidationStatus"
            />
          </q-form>

          <div>
            <div
              v-if="props.sideBarAction === 'load link'"
              style="max-height: 300px; overflow: auto"
            >
              <div
                v-for="(linkStr, index) in linksStrArr"
                :key="index"
                class="row align-center justify-between q-mb-sm"
              >
                <q-input
                  style="width: 80%"
                  :label="`ссылка ${index + 1}`"
                  outlined
                  v-model="linksStrArr[index]"
                  :id="linkStr"
                />

                <q-icon
                  name="add"
                  color="accent"
                  class="cursor-pointer"
                  size="18px"
                  @click.stop.prevent="linksStrArr.push('')"
                />

                <q-icon
                  v-if="index > 0"
                  name="delete"
                  color="accent"
                  class="cursor-pointer"
                  size="18px"
                  @click.stop.prevent="linksStrArr.pop()"
                />
              </div>

              <ser-submit-button @click="uploadLink" class="q-mt-sm" />
            </div>
          </div>
        </div>
      </div>
    </DialogWindow>

    <DialogWindow
      :title="'Ответить на поручение'"
      @close="emit('close')"
      v-if="['download file'].includes(props.sideBarAction)"
    >
      <template v-if="props.currentCamundaRow.camunda_docs?.length">
        <p
          v-for="(i_project, index) in props.currentCamundaRow.camunda_docs"
          :key="index"
          style="margin: 0; word-break: break-all"
        >
          <a
            :href="
              i_project.download_file_link +
              `&file_name=${i_project?.download_file_name ?? 'NULL'}`
            "
            target="_blank"
            style="color: #33ae8b"
          >
            {{ i_project.mask_file_name }}
          </a>
        </p>

        <div
          v-if="isReplacedFiles"
          class="flex justify-between q-mt-auto full-width"
        >
          <div class="self-end full-width q-pa-sm custom-form-style">
            <q-form @submit="reuploadFile" class="q-gutter-y-md">
              <q-file
                outlined
                v-model="file"
                multiple
                name="file"
                label="Файл"
                color="accent"
                :error="!fileValidationStatus"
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
                :loading="isFileLoading"
                :label="'Заменить файл'"
              />
            </q-form>
          </div>
        </div>
      </template>
    </DialogWindow>

    <DialogWindow
      :title="'Ответить на поручение'"
      @close="emit('close')"
      v-if="['watch link'].includes(props.sideBarAction)"
    >
      <template v-if="props.currentCamundaRow.source_links.length">
        <p
          v-for="(sLink, index) in props.currentCamundaRow.source_links"
          :key="index"
          style="margin: 0; word-break: break-all"
        >
          <a :href="sLink" target="_blank" style="color: #33ae8b">
            {{ sLink }}
          </a>
        </p>
      </template>
    </DialogWindow>
  </RightDialogPanel>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { CamundaAssignment } from 'src/api/camunda/models';
import { sendFileOrLinkToCamunda } from 'src/api/camunda/api';
import { useNotify } from 'src/composables/useNotify';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { SidebarCamundaActions } from 'src/modules/userTaskHub/types';

dayjs.extend(customParseFormat);

const { notifyError, notifySuccess } = useNotify();

const emit = defineEmits(['close']);

const linksStrArr = ref<string[]>(['']);

const isFileLoading = ref<boolean>(false);

const props = defineProps<{
  isModalOpen: boolean;
  currentCamundaRow: CamundaAssignment;
  sideBarAction: SidebarCamundaActions;
}>();

const isReplacedFiles = computed(() => {
  const createDateStr = props.currentCamundaRow?.file_creation_date;
  if (!createDateStr) {
    return false;
  }
  const create = dayjs(createDateStr, 'DD.MM.YYYY');
  return dayjs().isSame(create, 'day');
});

const file = ref<File[] | null>(null);

const uploadFileToCamunda = async (message: string) => {
  try {
    isFileLoading.value = true;
    await sendFileOrLinkToCamunda(
      props.currentCamundaRow?.document_id,
      'file',
      file.value,
      null,
    );
    notifySuccess(message);
    emit('close', true);
  } catch (error) {
    notifyError(error, 'Ошибка', 5000);
  } finally {
    isFileLoading.value = false;
  }
};

const uploadLinkToCamunda = async (message: string) => {
  try {
    await sendFileOrLinkToCamunda(
      props.currentCamundaRow?.document_id,
      'link',
      null,
      linksStrArr.value.filter((i) => i !== ''),
    );
    notifySuccess(message);
    emit('close', true);
  } catch (error) {
    notifyError(error, 'Ошибка', 5000);
  } finally {
    isFileLoading.value = false;
  }
};

const uploadFile = async () => {
  await uploadFileToCamunda('Файл загружен');
};

const uploadLink = async () => {
  await uploadLinkToCamunda('Cсылка загружена');
};

const reuploadFile = async () => {
  await uploadFileToCamunda('Файл заменен');
};

const fileValidationStatus = computed(() => {
  if (file.value) {
    return file.value?.every((i) => i.name.split('.')[0].length < 244);
  }
  return true;
});

const fileValidationErrorText =
  'Название документа не должно превышать 244 символа';

watch(
  fileValidationStatus,
  (nV) => {
    if (!nV) {
      notifyError(null, fileValidationErrorText);
    }
  },
  { immediate: true },
);
</script>
