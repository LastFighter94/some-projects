<template>
  <!-- BODY -->
  <div class="full-height q-pa-lg">
    <template v-if="!error">
      <!-- SEARCH AND CREATE -->
      <div class="row justify-between items-center q-mb-lg">
        <UserInput
          v-model="searchValue"
          placeholder="Найти"
          class="bg-form-input"
          search-input
          with-icon
        />
        <q-btn
          unelevated
          no-caps
          color="accent"
          label="Создать направление"
          @click="isShowCreateForm = true"
        />
      </div>

      <!-- TABLE -->
      <DirectionsListTable
        :rows="tableData"
        :search="searchValue"
        :loading="isLoading"
        @delete="handlerDelete"
        @edit="handlerEdit"
      />

      <!-- MODAL -->
      <DirectionsListCreateForm
        v-if="isShowCreateForm"
        v-model="isShowCreateForm"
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
    </template>
    <ErrorData v-if="error" :error="error" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useNotify } from 'src/composables/useNotify';
import { Directions, DirectionsBody } from 'src/api/directions/models';
import {
  fetchDirections,
  createDirection,
  updateDirection,
  deleteDirection,
} from 'src/api/directions/api';
import { useConfirmModalDialog } from 'src/components/common/dialog/useConfirmModalDialog';

const { notifyError, notifySuccess } = useNotify();

const error = ref<null | unknown>(null);
const tableData = ref<Array<Directions>>([]);
const searchValue = ref<string>('');
const isLoading = ref(true);

const isShowCreateForm = ref(false);
const editableItem = ref<Directions | null>(null);

const {
  isConfirmDialogOpen,
  closeConfirmDialog,
  showConfirmDialog,
  resolveConfirmDialog,
} = useConfirmModalDialog();

async function handlerDelete(item: Directions) {
  const confirmed = await showConfirmDialog();
  if (confirmed) {
    try {
      isLoading.value = true;
      await deleteDirection(item.id);
      notifySuccess('Запись успешно удалена');
      tableData.value = tableData.value.filter((i) => i.id !== item.id);
    } catch (errorFetch) {
      notifyError(error, 'Ошибка при удалении элемента');
    } finally {
      isLoading.value = false;
    }
  }
}
async function handlerCreate(body: DirectionsBody) {
  try {
    const response = await createDirection(body);
    notifySuccess('Запись успешно создана');
    tableData.value.push(response);
  } catch (errorFetch) {
    notifyError(error, 'Ошибка создания табличной записи');
  }

  isShowCreateForm.value = false;
}

async function handlerUpdate(id: number, body: DirectionsBody) {
  try {
    const response = await updateDirection(id, body);
    notifySuccess('Запись успешно изменена');
    tableData.value = tableData.value.map((i) => (i.id === id ? response : i));
  } catch (errorFetch) {
    notifyError(error, 'Ошибка изменения табличной записи');
  }

  isShowCreateForm.value = false;
  editableItem.value = null;
}

async function handlerEdit(item: Directions) {
  editableItem.value = item;
  isShowCreateForm.value = true;
}

async function fetchData() {
  try {
    isLoading.value = true;
    const response = await fetchDirections();
    tableData.value = response?.data ?? [];
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    isLoading.value = false;
  }
}

onMounted(fetchData);
</script>

<style scoped lang="scss"></style>
