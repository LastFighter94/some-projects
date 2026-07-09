<template>
  <q-dialog
    :model-value="props.modelValue"
    @update:modelValue="updateVisibility"
  >
    <q-card style="width: 700px; max-width: 80%" class="width-full">
      <q-card-section>
        <div class="text-h6">Создать группу</div>
      </q-card-section>

      <PpProductsObjectsForm
        v-model="formValues"
        @handleSubmit="handleSubmit"
      />

      <q-inner-loading :showing="props.loading" />
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ppProductObjectRequestBody } from 'src/api/ppProductsObjects/models';

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    loading: boolean;
  }>(),
  {
    modelValue: false,
    loading: false,
  },
);

const emit = defineEmits(['update:modelValue', 'onSubmit']);

const formValues = ref<ppProductObjectRequestBody>({
  product: 'oil_production',
  object_id: [],
  investment_project_id: null,
  precision: '',
  formula: '',
});

const updateVisibility = (value: boolean) => {
  emit('update:modelValue', value);
};

const handleSubmit = () => {
  emit('onSubmit', { ...formValues.value });
};
</script>
