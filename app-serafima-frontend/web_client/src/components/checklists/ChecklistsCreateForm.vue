<template>
  <q-dialog v-model:model-value="isShow" persistent>
    <q-card class="q-pa-md" style="width: 500px">
      <q-card-section class="q-pt-none">
        <div v-if="checklist?.id" class="text-h5">Изменение чеклиста</div>
        <div v-else class="text-h5">Создание чеклиста</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit="onSubmit" class="q-gutter-y-md">
          <q-select
            v-model="form.gate"
            :options="gateOptions"
            label="Гейт"
            emit-value
            map-options
            outlined
            :rules="[(val) => !!val || 'Выберите гейт']"
            color="accent"
          />

          <q-input
            v-model="form.name"
            outlined
            color="accent"
            label="Название"
            :rules="[
              (val) => (val && val.length > 0) || 'Введите название',
              (val) =>
                !props.names.includes(val) ||
                'Чеклист с таким названием уже существует',
            ]"
          />

          <q-input
            v-model="form.description"
            outlined
            color="accent"
            label="Описание"
            type="textarea"
            input-style="resize: none;"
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
import { getGatesName } from 'src/components/kanban/dataHandler';
import { Checklist } from './model';

const emit = defineEmits(['create', 'update:model-value']);

const props = defineProps<{
  modelValue: boolean;
  checklist?: Checklist | null;
  names: string[];
}>();

const isShow = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:model-value', value),
});

const form = ref({
  gate: props.checklist?.gate || '',
  name: props.checklist?.name || '',
  description: props.checklist?.description || '',
});

function onSubmit() {
  emit('create', form.value);
  form.value = {
    gate: '',
    name: '',
    description: '',
  };
  isShow.value = false;
}

const gateOptions = ['2', '3', '4', '5', '6'].map((gate) => ({
  value: gate,
  label: `Гейт ${gate} (Закрытие гейта '${getGatesName(parseInt(gate, 10) - 2)}')`,
}));

watch(
  () => props.checklist,
  (checklist) => {
    if (checklist) {
      form.value = {
        gate: checklist.gate || '',
        name: checklist.name || '',
        description: checklist.description || '',
      };
    }
  },
  { immediate: true },
);
</script>

<style scoped lang="scss"></style>
