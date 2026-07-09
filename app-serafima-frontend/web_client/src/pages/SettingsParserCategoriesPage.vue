<template>
  <div class="full-height q-pa-lg">
    <ErrorData v-if="error" :error="error" />
    <template v-else>
      <ParserCategoriesTable
        v-model="data"
        :loading="isLoading"
        @onOpenCreate="handleOpenCreate"
        @onMenuSelect="handleMenuSelect"
      />
      <ParserCategoryCreateDialog
        v-model="showCreate"
        :loading="isSubmitting"
        @onSubmit="handleCreate"
      />
      <ParserCategoryEditDialog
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
  fetchParserCategories,
  createParserCategory,
  editParserCategory,
  deleteParserCategory,
} from 'src/api/parserCategories/api';
import { useNotify } from 'src/composables/useNotify';
import {
  actions,
  ParserCategory,
  MenuAction,
} from 'src/api/parserCategories/models';

const { notifyError, notifySuccess } = useNotify();

const data = ref<ParserCategory[]>([]);
const error = ref<null | unknown>(null);
const showCreate = ref(false);
const showEdit = ref(false);
const isLoading = ref(false);
const isSubmitting = ref(false);
const itemForEdit = ref<ParserCategory>();

const handleOpenCreate = () => {
  showCreate.value = true;
};

const handleOpenEdit = (row: ParserCategory) => {
  itemForEdit.value = row;
  showEdit.value = true;
};

const fetchData = async () => {
  isLoading.value = true;

  try {
    const response = await fetchParserCategories();

    data.value = response?.categories ?? [];
  } catch (e) {
    error.value = e;
  } finally {
    isLoading.value = false;
  }
};

const handleCreate = async (formValues: { name: string }) => {
  isSubmitting.value = true;

  try {
    await createParserCategory(formValues);

    notifySuccess('Категория успешно создана');

    showCreate.value = false;

    fetchData();
  } catch (e) {
    notifyError(e, 'Произошла ошибка');
  } finally {
    isSubmitting.value = false;
  }
};

const handleEdit = async ({ id, name }: { id: number; name: string }) => {
  isSubmitting.value = true;

  try {
    await editParserCategory({ id, name });

    notifySuccess('Категория успешно изменена');

    showEdit.value = false;

    fetchData();
  } catch (e) {
    notifyError(e, 'Произошла ошибка');
  } finally {
    isSubmitting.value = false;
  }
};

const handleDelete = async (row: ParserCategory) => {
  const { id } = row;

  isLoading.value = true;

  try {
    await deleteParserCategory(id);

    fetchData();
  } catch (e) {
    error.value = e;

    isLoading.value = false;
  }
};

const handleMenuSelect = (action: MenuAction, row: ParserCategory) => {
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
