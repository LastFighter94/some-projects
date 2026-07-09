<template>
  <q-dialog :model-value="modelValue" @update:modelValue="updateVisibility">
    <q-card>
      <q-card-section class="row items-center">
        <q-avatar icon="warning" color="warning" text-color="white" />
        <span class="q-ml-sm text-h6"> Внимание! </span>
      </q-card-section>
      <q-card-section class="q-pt-none">
        Данное изменение может привести к сбросу ролей у всех пользователей.
      </q-card-section>

      <q-card-actions :align="'between'">
        <q-btn flat label="Отмена" color="primary" v-close-popup />
        <q-btn flat label="Ознакомлен" color="accent" @click="handleSubmit" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['update:modelValue', 'onSubmit']);

const updateVisibility = (value: boolean) => {
  emit('update:modelValue', value);
};

const handleSubmit = () => {
  emit('onSubmit');
};
</script>
