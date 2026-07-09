<template>
  <!-- BODY -->
  <div class="full-height q-pa-lg">
    <template v-if="!isError">
      <div class="flex justify-between align-center q-mb-md">
        <span class="text-h5 text-weight-medium">Чеклисты</span>
      </div>

      <ChecklistsFilters
        class="q-pb-md"
        :checklists="checklists"
        @update="filteredChecklists = $event"
      />

      <ChecklistsTable
        :checklists="filteredChecklists"
        @edit="onEdit"
        @select="onSelect"
        @activate="onActivate"
      />
    </template>
    <ErrorData v-if="isError" />
  </div>

  <!-- MODAL -->
  <ChecklistsCreateForm
    v-model="isShowCreateChecklist"
    :checklist="currentItem"
    :names="checklistNames"
    @create="handlerCreateChecklist"
  />
  <ChecklistsCreateForm
    v-if="currentItem?.id"
    v-model="isShowUpdateChecklist"
    :checklist="currentItem"
    :names="checklistNames"
    @create="handlerUpdateChecklist"
  />

  <ConfirmModalDialog
    :show="currentActiveId !== null"
    label-confirm="Активировать"
    label-cancel="Отмена"
    @confirm="handlerActivateChecklists(currentActiveId)"
    @close="currentActiveId = null"
  >
    <template #title>Вы действительно хотите активировать чек-лист?</template>
    <template #message>
      После активации изменение чек-листа станет недоступно. Добавление
      чек-поинтов в чек-лист станет недоступно.
    </template>
  </ConfirmModalDialog>

  <!-- HEADER -->
  <TeleportTarget to="#page-header">
    <HeaderWithBack title="Серафима" subtitle="(Чеклисты)">
      <template #actions>
        <q-btn
          noCaps
          unelevated
          color="accent"
          label="Создать"
          @click="onCreateChecklist"
        ></q-btn>
      </template>
    </HeaderWithBack>
  </TeleportTarget>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import {
  fetchChecklists,
  activateChecklist,
  createChecklists,
  updateChecklists,
} from 'src/api/api';
import { useNotify } from 'src/composables/useNotify';
import { useUrl } from 'src/composables/useUrl';
import { ApiError } from 'src/api/coreApi';
import { useStore } from 'src/stores/useStore';
import { Checklist } from './model';

const { notifyError, notifySuccess } = useNotify();
const { router } = useUrl();
const { loadingStore } = useStore();

const currentItem = ref<Checklist | null>(null);

const stateNames: Record<string, string> = {
  draft: 'Черновик',
  active: 'Активный',
  archive: 'Архивный',
} as const;

const checklistsData = ref<Array<Checklist>>([]);
const checklists = computed<Array<Checklist>>(
  () =>
    checklistsData.value?.map((el: Checklist) => ({
      ...el,
      stateName: stateNames[el.state] ?? '',
    })) ?? [],
);
const checklistNames = computed(() =>
  checklistsData.value.map((el) => el.name),
);

const filteredChecklists = ref<Checklist[]>([...checklists.value]);

const isShowCreateChecklist = ref(false);
const isShowUpdateChecklist = ref(false);
const currentActiveId = ref<number | null>(null);

const isError = ref(false);

async function getChecklists() {
  try {
    loadingStore.startLoading();
    const response = await fetchChecklists();
    checklistsData.value = response?.checklists ?? [];
  } catch (error) {
    isError.value = true;
  } finally {
    loadingStore.stopLoading();
  }
}

async function handlerActivateChecklists(id: number | null) {
  if (!id) {
    return;
  }
  try {
    await activateChecklist(id);
    await getChecklists();
    notifySuccess('Чеклист активирован');
  } catch (error) {
    notifyError(error, 'Чеклист не активирован');
  }
}

async function handlerCreateChecklist(
  data: Parameters<typeof createChecklists>[0],
) {
  try {
    await createChecklists(data);
  } catch (error) {
    if (
      error instanceof ApiError &&
      error.errorCode === 'checklist_name_error'
    ) {
      currentItem.value = data as Checklist;
      isShowCreateChecklist.value = true;
    } else {
      notifyError(error, 'Чек-лист не создан');
    }
    return;
  }

  try {
    await getChecklists();
  } catch (error) {
    notifyError(error, 'Ошибка при обновлении данных');
  }

  notifySuccess('Чек-лист создан');
  currentItem.value = null;
}
async function handlerUpdateChecklist(
  data: Parameters<typeof createChecklists>[0],
) {
  if (!currentItem.value) {
    return;
  }
  try {
    await updateChecklists(currentItem.value?.id, data);
    await getChecklists();
    notifySuccess('Чек-лист изменен');
  } catch (error) {
    notifyError(error, 'Ошибка изменения Чек-листа');
  }
  currentItem.value = null;
}

function onSelect(row: Checklist) {
  router.push({
    name: 'checkpoint',
    params: { id: row.id },
    query: {
      title: row.name,
      back: 'checklist',
      readonly: row.state !== 'draft' ? 1 : 0,
    },
  });
}
function onEdit(row: Checklist) {
  currentItem.value = row;
  isShowUpdateChecklist.value = true;
}

async function onActivate(row: Checklist) {
  currentActiveId.value = row.id;
}

function onCreateChecklist() {
  isShowCreateChecklist.value = true;
}

onMounted(async () => {
  await getChecklists();
});
</script>

<style scoped lang="scss"></style>
