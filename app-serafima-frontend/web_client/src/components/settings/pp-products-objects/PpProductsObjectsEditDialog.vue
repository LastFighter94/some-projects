<template>
  <q-dialog
    :model-value="props.modelValue"
    @update:modelValue="updateVisibility"
  >
    <q-card style="width: 700px; max-width: 80%" class="width-full">
      <q-card-section>
        <div class="text-h6">Редактировать группу</div>
      </q-card-section>

      <PpProductsObjectsForm
        v-model="formValues"
        @handleSubmit="handleSubmit"
        :editState="true"
      />

      <q-inner-loading :showing="props.loading" />
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

import {
  ppProductObject,
  ppProductObjectRequestBody,
} from 'src/api/ppProductsObjects/models';

const props = defineProps<{
  modelValue: boolean;
  item: ppProductObject | null;
  loading: boolean;
}>();

const emit = defineEmits(['update:modelValue', 'onSubmit']);

const formValues = ref<ppProductObjectRequestBody>({
  product: 'oil_production',
  object_id: [],
  investment_project_id: props.item?.investment_project.id ?? 0,
  precision: 3,
  formula: '',
});

const updateVisibility = (value: boolean) => {
  emit('update:modelValue', value);
};

const handleSubmit = () => {
  emit('onSubmit', { ...formValues.value });
};

watch(
  () => props.item,
  (newVal) => {
    formValues.value = {
      object_id: newVal?.object_id ?? [],
      product: newVal?.product.name ?? 'oil_production',
      investment_project_id: props.item?.investment_project.id ?? null,
      precision: props.item?.precision ?? 1,
      formula: props.item?.formula ?? '',
    };
  },
  { deep: true },
);
</script>
