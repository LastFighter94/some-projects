<template>
  <div class="full-height q-pa-lg">
    <ErrorData v-if="error" :error="error" />
    <template v-else>
      <PpProductsObjectsTable
        v-model="data"
        :loading="isLoading"
        @onOpenCreate="handleOpenCreate"
        @onMenuSelect="handleMenuSelect"
      />
      <PpProductsObjectsCreateDialog
        v-model="showCreate"
        :loading="isSubmitting"
        :project-id="projectId"
        @onSubmit="handleCreate"
      />
      <PpProductsObjectsEditDialog
        v-model="showEdit"
        :loading="isSubmitting"
        :item="itemForEdit"
        @onSubmit="handleEdit"
      />
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useNotify } from 'src/composables/useNotify';
import { actions, MenuAction } from 'src/api/miningInformationGroups/models';
import {
  createPpProductObject,
  deletePpProductObject,
  editPpProductObject,
  fetchPpProductObjectsFormulas,
} from 'src/api/ppProductsObjects/api';
import {
  ppProductObject,
  ppProductObjectRequestBody,
} from 'src/api/ppProductsObjects/models';
import { useMainStore } from 'stores/mainStore';

const mainStore = useMainStore();
const projectId = computed(() => mainStore.investmentProjectId);

const { notifyError, notifySuccess } = useNotify();

const data = ref<ppProductObject[]>([]);
const error = ref<null | unknown>(null);
const showCreate = ref(false);
const showEdit = ref(false);
const isLoading = ref(false);
const isSubmitting = ref(false);
const itemForEdit = ref<ppProductObject | null>(null);

const handleOpenCreate = () => {
  showCreate.value = true;
};

const handleOpenEdit = (row: ppProductObject) => {
  itemForEdit.value = row;
  showEdit.value = true;
};

const fetchData = async () => {
  isLoading.value = true;

  try {
    const response = await fetchPpProductObjectsFormulas();
    data.value = response.data ?? [];
  } catch (e) {
    error.value = e;
  } finally {
    isLoading.value = false;
  }
};

const handleCreate = async (formValues: ppProductObjectRequestBody) => {
  isSubmitting.value = true;

  try {
    await createPpProductObject(formValues);
    notifySuccess('Категория успешно создана');
    showCreate.value = false;
    await fetchData();
  } catch (e) {
    // error.value = e;
    notifyError(e, 'Произошла ошибка');
  } finally {
    isSubmitting.value = false;
  }
};

const handleEdit = async (row: ppProductObjectRequestBody) => {
  isSubmitting.value = true;

  try {
    await editPpProductObject(itemForEdit.value?.id ?? 0, row);
    notifySuccess('Категория успешно изменена');
    showEdit.value = false;
    await fetchData();
  } catch (e) {
    // error.value = e;
    notifyError(e, 'Произошла ошибка');
  } finally {
    isSubmitting.value = false;
  }
};

const handleDelete = async (row: ppProductObject) => {
  isLoading.value = true;
  const { id } = row;

  try {
    await deletePpProductObject(id);
    notifySuccess('Категория успешно удалена');
    await fetchData();
  } catch (e) {
    error.value = e;
    notifyError(e, 'Произошла ошибка');
  } finally {
    isLoading.value = false;
  }
};

const handleMenuSelect = (action: MenuAction, row: ppProductObject) => {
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
