<template>
  <q-dialog :model-value="modelValue" @update:modelValue="updateVisibility">
    <q-card style="width: 700px; max-width: 80%" class="width-full">
      <q-card-section>
        <div class="text-h6">Редактировать категорию</div>
      </q-card-section>

      <q-card-section class="q-pt-none">
        <ParserCategoryCreateForm v-model="formValues" />
      </q-card-section>

      <q-card-actions :align="'right'">
        <q-btn flat label="Отмена" color="primary" v-close-popup />
        <q-btn label="Сохранить" color="accent" @click="handleSubmit" />
      </q-card-actions>
      <q-inner-loading :showing="loading" />
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref, toRef, watch } from 'vue';

import { ParserCategory } from 'src/api/parserCategories/models';

const props = defineProps<{
  modelValue: boolean;
  item?: ParserCategory;
  loading?: boolean;
}>();

const emit = defineEmits(['update:modelValue', 'onSubmit']);

const formValues = ref();
const formValuesReadOnly = toRef(props, 'item');

const updateVisibility = (value: boolean) => {
  emit('update:modelValue', value);
};

const handleSubmit = () => {
  if (!props.item) {
    return;
  }

  emit('onSubmit', { ...formValues.value });
};

watch(formValuesReadOnly, () => {
  formValues.value = {
    id: formValuesReadOnly.value?.id,
    name: formValuesReadOnly.value?.category_name,
  };
});
</script>
