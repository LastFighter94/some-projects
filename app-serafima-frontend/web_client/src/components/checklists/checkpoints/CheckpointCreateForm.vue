<template>
  <q-dialog v-model:model-value="isShow" persistent>
    <q-card class="q-pa-md" style="width: 500px">
      <q-card-section class="q-pt-none">
        <div v-if="!checkpoint" class="text-h5">Создание чек-поинта</div>
        <div v-else class="text-h5">Изменение чек-поинта</div>
      </q-card-section>
      <q-card-section>
        <q-form @submit="onSubmit" class="q-gutter-y-md">
          <q-input
            v-model="form.name"
            outlined
            color="accent"
            label="Название"
            lazy-rules
            :rules="[(val) => (val && val.length > 0) || 'Введите название']"
          />

          <q-input
            v-model="form.description"
            outlined
            color="accent"
            label="Описание"
            type="textarea"
            input-style="resize: none;"
            lazy-rules
            :rules="[(val) => (val && val.length > 0) || 'Введите описание']"
          />

          <div class="q-mt-md flex justify-between">
            <q-btn type="submit" label="Записать" color="accent" />
            <q-btn v-close-popup label="Закрыть" color="secondary" />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { Checkpoint, CheckpointBody } from 'src/components/checklists/model';

const emit = defineEmits(['create', 'update', 'update:model-value']);

const props = defineProps<{
  modelValue: boolean;
  checkpoint?: Checkpoint;
}>();

const isShow = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:model-value', value),
});

const form = ref<CheckpointBody>({
  name: '',
  description: '',
});

function onSubmit() {
  emit('create', form.value);
  if (props.checkpoint) {
    emit('update', props.checkpoint.id, form.value);
  }
  form.value = {
    name: '',
    description: '',
  };
  isShow.value = false;
}

watch(
  () => props.checkpoint,
  (checkpoint: Checkpoint | undefined) => {
    if (checkpoint) {
      const data = {
        name: checkpoint?.name || '',
        description: checkpoint?.description || '',
      };
      form.value = data;
    }
  },
  { immediate: true },
);
</script>

<style scoped lang="scss"></style>
