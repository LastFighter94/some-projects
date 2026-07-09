<template>
  <q-dialog :model-value="modelValue" @update:modelValue="updateVisibility">
    <q-card class="width-full">
      <q-card-section>
        <div class="text-h6">Создать группу</div>
      </q-card-section>

      <q-card-section class="q-pt-none">
        <MiningInformationGroupsCreateForm v-model="formValues" />
      </q-card-section>

      <q-card-actions :align="'right'">
        <q-btn flat label="Отмена" color="primary" v-close-popup />
        <q-btn label="Создать" color="accent" @click="handleSubmit" />
      </q-card-actions>
      <q-inner-loading :showing="loading" />
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update:modelValue', 'onSubmit']);

const formValues = ref({
  title: '',
});

const updateVisibility = (value: boolean) => {
  emit('update:modelValue', value);
};

const handleSubmit = () => {
  emit('onSubmit', formValues.value);
};
</script>
