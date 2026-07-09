<template>
  <q-dialog :model-value="modelValue" @update:modelValue="updateVisibility">
    <q-card class="width-full">
      <q-card-section>
        <div class="text-h6">
          {{ item !== null ? 'Редактировать роль' : 'Создать роль' }}
        </div>
      </q-card-section>

      <q-card-section class="q-pt-none">
        <RoleCreateForm v-model="formValues" />
      </q-card-section>

      <q-card-actions :align="'right'">
        <q-btn flat no-caps label="Отмена" color="primary" v-close-popup />
        <q-btn
          :label="item !== null ? 'Сохранить' : 'Создать'"
          color="accent"
          no-caps
          unelevated
          @click="handleSubmit"
        />
      </q-card-actions>
      <q-inner-loading :showing="loading" />
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref, toRef, watch } from 'vue';

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  item: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(['update:modelValue', 'onSubmit']);

const formValues = ref({
  name: '',
  description: '',
});

const formValuesReadOnly = toRef(props, 'item');

const updateVisibility = (value: boolean) => {
  emit('update:modelValue', value);
};

const handleSubmit = () => {
  emit('onSubmit', formValues.value);
};

watch(formValuesReadOnly, () => {
  formValues.value = {
    name: formValuesReadOnly.value?.name,
    description: formValuesReadOnly.value?.description,
  };
});
</script>
