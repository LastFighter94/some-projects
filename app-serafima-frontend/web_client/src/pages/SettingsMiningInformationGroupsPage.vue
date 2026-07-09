<template>
  <div class="full-height q-pa-lg">
    <ErrorData v-if="error" :error="error" />
    <template v-else>
      <MiningInformationGroupsTable
        v-model="data"
        :loading="isLoading"
        @onOpenCreate="handleOpenCreate"
        @onMenuSelect="handleMenuSelect"
      />
      <MiningInformationGroupsCreateDialog
        v-model="showCreate"
        :loading="isSubmitting"
        @onSubmit="handleCreate"
      />
      <MiningInformationGroupsEditDialog
        v-model="showEdit"
        :item="itemForEdit"
        :loading="isSubmitting"
        @onSubmit="handleEdit"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import {
  fetchMiningInformationGroups,
  createMiningInformationGroup,
  editMiningInformationGroup,
  deleteMiningInformationGroup,
} from 'src/api/miningInformationGroups/api';
import { useNotify } from 'src/composables/useNotify';
import {
  actions,
  MiningInformationGroup,
  MenuAction,
} from 'src/api/miningInformationGroups/models';

const { notifyError, notifySuccess } = useNotify();

const data = ref<MiningInformationGroup[]>([]);
const error = ref<null | unknown>(null);
const showCreate = ref(false);
const showEdit = ref(false);
const isLoading = ref(false);
const isSubmitting = ref(false);
const itemForEdit = ref<MiningInformationGroup>();

const handleOpenCreate = () => {
  showCreate.value = true;
};

const handleOpenEdit = (row: MiningInformationGroup) => {
  itemForEdit.value = row;
  showEdit.value = true;
};

const fetchData = async () => {
  isLoading.value = true;

  try {
    const { data: tableData } = await fetchMiningInformationGroups();

    data.value = tableData ?? [];
  } catch (e) {
    error.value = e;
  } finally {
    isLoading.value = false;
  }
};

const handleCreate = async (formValues: { title: string }) => {
  isSubmitting.value = true;

  try {
    await createMiningInformationGroup(formValues);

    notifySuccess('Категория успешно создана');

    showCreate.value = false;

    fetchData();
  } catch (e) {
    notifyError(e, 'Произошла ошибка');
  } finally {
    isSubmitting.value = false;
  }
};

const handleEdit = async ({ id, title }: { id: number; title: string }) => {
  isSubmitting.value = true;

  try {
    await editMiningInformationGroup({ id, title });

    notifySuccess('Категория успешно изменена');

    showEdit.value = false;

    fetchData();
  } catch (e) {
    notifyError(e, 'Произошла ошибка');
  } finally {
    isSubmitting.value = false;
  }
};

const handleDelete = async (row: MiningInformationGroup) => {
  const { id } = row;

  isLoading.value = true;

  try {
    await deleteMiningInformationGroup(id);

    fetchData();
  } catch (e) {
    error.value = e;

    isLoading.value = false;
  }
};

const handleMenuSelect = (action: MenuAction, row: MiningInformationGroup) => {
  switch (action) {
    case actions.edit:
      handleOpenEdit(row);

      break;
    case actions.delete:
      handleDelete(row);

      break;
    default:
      console.warn('Action not found');
  }
};

onMounted(() => {
  fetchData();
});
</script>
