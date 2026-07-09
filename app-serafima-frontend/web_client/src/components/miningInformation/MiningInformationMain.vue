<template>
  <!-- BODY -->
  <div class="full-height q-pa-lg">
    <template v-if="!error">
      <MiningInformationTable
        :rows="transformedData"
        :loading="isLoading"
        @delete="handlerDelete"
        @edit="handlerEdit"
      />
    </template>
    <ErrorData v-if="error" :error="error" />
  </div>

  <ConfirmModalDialog
    :show="isConfirmDialogOpen"
    label-confirm="Удалить"
    label-cancel="Отмена"
    type="danger"
    title="Вы уверены, что хотите удалить запись?"
    @confirm="resolveConfirmDialog(true)"
    @close="closeConfirmDialog"
  />

  <!-- HEADER -->
  <TeleportTarget to="#header-actions">
    <q-btn
      v-if="userStore.permissionsArray.includes('mining_inform_data_create')"
      noCaps
      unelevated
      color="accent"
      label="Добавить запись"
      to="/mining-information/new"
    ></q-btn>
  </TeleportTarget>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';

import { useMainStore } from 'stores/mainStore';
import { useStore } from 'src/stores/useStore';
import { useConfirmModalDialog } from 'src/components/common/dialog/useConfirmModalDialog';
import { useNotify } from 'src/composables/useNotify';

import {
  deleteMiningInformation,
  fetchMiningInformation,
} from 'src/api/miningInformation/api';
import { MiningInformation } from 'src/api/miningInformation/models';

const router = useRouter();
const mainStore = useMainStore();
const { userStore } = useStore();
const { notifyError, notifySuccess } = useNotify();

const {
  isConfirmDialogOpen,
  closeConfirmDialog,
  showConfirmDialog,
  resolveConfirmDialog,
} = useConfirmModalDialog();

const error = ref<null | unknown>(null);
const isLoading = ref(false);
const tableData = ref<MiningInformation[]>([]);

const investmentProjectId = computed(() => mainStore.investmentProjectId);

const transformedData = computed(() => {
  const filtered = tableData.value.filter(
    (item: MiningInformation) =>
      String(item.investment_project?.id) === String(investmentProjectId.value),
  );

  return filtered.map((item: MiningInformation) =>
    Object.keys(item).reduce((accum, key) => {
      const value = item[key as keyof MiningInformation];

      if (key === 'group') {
        return {
          ...accum,
          group_title:
            typeof value === 'object' && 'title' in value ? value.title : '',
        };
      }

      return {
        ...accum,
        [key]: value,
      };
    }, {}),
  ) as MiningInformation[];
});

const handlerEdit = (item: MiningInformation) => {
  router.push({
    name: 'mining-information-edit',
    params: {
      id: item.id,
    },
  });
};

const handlerDelete = async (item: MiningInformation) => {
  const confirmed = await showConfirmDialog();

  if (confirmed) {
    isLoading.value = true;

    try {
      await deleteMiningInformation(item.id);

      notifySuccess('Запись успешно удалена');

      tableData.value = tableData.value.filter((i) => i.id !== item.id);
    } catch (errorFetch) {
      notifyError(error, 'Ошибка при удалении элемента');
    } finally {
      isLoading.value = false;
    }
  }
};

const fetchData = async () => {
  isLoading.value = true;

  try {
    const { data } = await fetchMiningInformation();

    tableData.value = data || [];
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    isLoading.value = false;
  }
};

const investProjectId = computed(() => mainStore.investmentProjectId);

watch(investProjectId, fetchData);

onMounted(async () => {
  await fetchData();
});
</script>

<style scoped lang="scss"></style>
