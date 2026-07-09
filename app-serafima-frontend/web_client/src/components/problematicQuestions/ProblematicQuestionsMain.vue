<template>
  <!-- BODY -->
  <div class="full-height q-pa-lg">
    <template v-if="!error">
      <ProblematicQuestionsTable
        :rows="tableData"
        @delete="handlerDelete"
        @edit="handlerEdit"
      />
    </template>
    <ErrorData v-if="error" :error="error" />
  </div>

  <!-- MODAL -->
  <ProblematicQuestionsCreateForm
    v-if="isShowCreateForm"
    v-model="isShowCreateForm"
    :projectId="mainStore.investmentProjectId"
    :item="editableItem"
    @create="handlerCreate"
    @update="handlerUpdate"
  />

  <ConfirmModalDialog
    :show="isConfirmDialogOpen"
    label-confirm="Удалить"
    label-cancel="Отмена"
    type="danger"
    title="Вы уверены, что хотите удалить этот элемент?"
    @confirm="resolveConfirmDialog(true)"
    @close="closeConfirmDialog"
  />

  <!-- HEADER -->
  <TeleportTarget to="#header-actions">
    <q-btn
      v-if="userStore.permissionsArray.includes('handler_create')"
      noCaps
      unelevated
      color="accent"
      label="Создать"
      @click="isShowCreateForm = true"
    ></q-btn>
  </TeleportTarget>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import {
  fetchProblemQuestions,
  createProblemQuestions,
  deleteProblemQuestions,
  updateProblemQuestions,
} from 'src/api/problemQuestions/api';
import { useConfirmModalDialog } from 'src/components/common/dialog/useConfirmModalDialog';
import { useNotify } from 'src/composables/useNotify';
import { useStore } from 'src/stores/useStore';
import {
  ProblemQuestion,
  ProblemQuestionBody,
} from 'src/api/problemQuestions/models';
// import { pause } from 'src/common/timeoutUtils';

const { notifyError, notifySuccess } = useNotify();
const { loadingStore, userStore, mainStore } = useStore();

const error = ref<null | unknown>(null);
const tableDataAll = ref<Array<ProblemQuestion>>([]);
const tableData = ref<Array<ProblemQuestion>>([]);

const isShowCreateForm = ref(false);
const editableItem = ref<ProblemQuestion | null>(null);

const {
  isConfirmDialogOpen,
  closeConfirmDialog,
  showConfirmDialog,
  resolveConfirmDialog,
} = useConfirmModalDialog();

async function handlerCreate(body: ProblemQuestionBody) {
  try {
    const response = await createProblemQuestions(body);
    // await pause(6000);
    notifySuccess('Запись успешно создана');
    tableData.value.push(response);
  } catch (errorFetch) {
    notifyError(error, 'Ошибка создания табличной записи');
  }

  isShowCreateForm.value = false;
}

async function handlerEdit(item: ProblemQuestion) {
  editableItem.value = item;
  isShowCreateForm.value = true;
}

async function handlerUpdate(id: number, body: ProblemQuestionBody) {
  try {
    const response = await updateProblemQuestions(id, body);
    notifySuccess('Запись успешно изменена');
    tableData.value = tableData.value.map((i) => (i.id === id ? response : i));
  } catch (errorFetch) {
    notifyError(error, 'Ошибка изменения табличной записи');
  }

  isShowCreateForm.value = false;
  editableItem.value = null;
}

async function handlerDelete(item: ProblemQuestion) {
  const confirmed = await showConfirmDialog();
  if (confirmed) {
    try {
      loadingStore.startLoading();
      await deleteProblemQuestions(item.id);
      notifySuccess('Запись успешно удалена');
      tableData.value = tableData.value.filter((i) => i.id !== item.id);
    } catch (errorFetch) {
      notifyError(error, 'Ошибка при удалении элемента');
    } finally {
      loadingStore.stopLoading();
    }
  }
}

async function getProblemQuestions() {
  try {
    loadingStore.startLoading();
    const response = await fetchProblemQuestions();
    tableDataAll.value = response?.data ?? [];
    tableData.value = tableDataAll.value.filter(
      (i) =>
        !i.investment_project ||
        i.investment_project.id === mainStore.investmentProjectId,
    );
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    loadingStore.stopLoading();
  }
}

onMounted(async () => {
  await getProblemQuestions();
});

watch(isShowCreateForm, (val: boolean) => {
  if (!val) {
    editableItem.value = null;
  }
});
watch(
  () => mainStore.investmentProjectId,
  async () => {
    await getProblemQuestions();
  },
);
</script>

<style scoped lang="scss"></style>
