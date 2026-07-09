<template>
  <!-- BODY -->
  <div class="full-height q-pa-lg">
    <template v-if="!isError">
      <div class="text-h5">
        <span class="text-weight-medium">Чек-поинты</span>
        <span v-if="readonly" class="text-tertiary"> (только чтение) </span>
      </div>
      <CheckpointTable
        :readonly="readonly"
        :rows="checkpoints"
        @delete="(row) => (currentDeleteId = row.id)"
        @edit="(row) => (currentItem = row)"
      ></CheckpointTable>
    </template>
    <ErrorData v-if="isError" />
  </div>

  <!-- MODAL -->
  <CheckpointCreateForm
    v-model="isShowCreateModal"
    @create="handlerCreateCheckpoint"
  />
  <CheckpointCreateForm
    v-if="currentItem"
    :model-value="!!currentItem"
    :checkpoint="currentItem"
    @update="handlerUpdateCheckpoint"
    @update:model-value="currentItem = null"
  />

  <ConfirmModalDialog
    :show="currentDeleteId !== null"
    label-confirm="Удалить"
    label-cancel="Отмена"
    type="danger"
    @confirm="handlerDeleteCheckpoint(currentDeleteId)"
    @close="currentDeleteId = null"
  >
    <template #title>Вы действительно хотите удалить чек-поинт?</template>
  </ConfirmModalDialog>

  <!-- HEADER -->
  <TeleportTarget to="#page-header">
    <HeaderWithBack
      :title="
        queryParams.title
          ? `Чеклист: ${queryParams.title}`
          : `Чекпоинты для чеклиста #${props.checklistId}`
      "
      :haveBack="true"
      @clickBack="router.push({ name: 'checklist' })"
    >
      <template #actions>
        <q-btn
          noCaps
          unelevated
          color="accent"
          label="Создать"
          :disable="readonly"
          @click="onCreateCheckpoint"
        ></q-btn>
      </template>
    </HeaderWithBack>
  </TeleportTarget>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import {
  fetchCheckpoints,
  deleteCheckpoint,
  createCheckpoint,
  updateCheckpoint,
} from 'src/api/api';
import { useNotify } from 'src/composables/useNotify';
import { useUrl } from 'src/composables/useUrl';
import { Checkpoint, CheckpointBody } from 'src/components/checklists/model';
import { useStore } from 'src/stores/useStore';

const { loadingStore } = useStore();

const props = defineProps<{
  checklistId: number;
}>();

const { notifyError, notifySuccess } = useNotify();
const { router, queryParams } = useUrl();

const checkpoints = ref<Array<Checkpoint>>([]);
const currentDeleteId = ref<number | null>(null);
const currentItem = ref<Checkpoint | null>(null);

const isShowCreateModal = ref(false);

const isError = ref(false);

const readonly = computed(() => queryParams.value.readonly === '1');

function onCreateCheckpoint() {
  isShowCreateModal.value = true;
}

async function getCheckpoints() {
  try {
    loadingStore.startLoading();
    const response = await fetchCheckpoints(props.checklistId);
    checkpoints.value = response?.checkpoints ?? [];
  } catch (error) {
    isError.value = true;
  } finally {
    loadingStore.stopLoading();
  }
}
async function handlerDeleteCheckpoint(id: number | null) {
  if (!id) {
    return;
  }
  try {
    await deleteCheckpoint(props.checklistId, id);
    notifySuccess('Чек-поинт удален');
  } catch (error) {
    notifyError(error, 'Ошибка удаления чек-понита');
  } finally {
    currentDeleteId.value = null;
  }

  await getCheckpoints();
}

async function handlerCreateCheckpoint(data: CheckpointBody) {
  try {
    await createCheckpoint(props.checklistId, data);
    notifySuccess('Чек-поинт создан');
  } catch (error) {
    notifyError(error, 'Ошибка создания чек-поинта');
  }

  await getCheckpoints();
}
async function handlerUpdateCheckpoint(id: number, data: CheckpointBody) {
  try {
    await updateCheckpoint(props.checklistId, data);
    notifySuccess('Чек-поинт изменен');
  } catch (error) {
    notifyError(error, 'Ошибка сохранения чек-поинта');
  } finally {
    currentItem.value = null;
  }

  await getCheckpoints();
}

onMounted(async () => {
  await getCheckpoints();
});
</script>

<style scoped lang="scss"></style>
