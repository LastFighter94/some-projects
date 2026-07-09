<template>
  <q-dialog v-model:model-value="isShow" persistent>
    <q-card class="history-dialog__card">
      <div class="q-pa-md">
        <q-card-section class="q-py-none">
          <div class="text-h5">Вы уверены?</div>
        </q-card-section>
      </div>
      <div class="row justify-end q-px-md q-py-sm">
        <q-btn
          v-close-popup
          label="Да"
          @click="emit('confirmAction')"
          color="accent"
          class="q-mr-sm"
        />
        <q-btn v-close-popup label="Закрыть" color="secondary" />
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const emit = defineEmits(['update:model-value', 'confirmAction']);

const props = defineProps<{
  modelValue: boolean;
}>();

const isShow = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:model-value', value),
});
</script>

<style scoped lang="scss"></style>
