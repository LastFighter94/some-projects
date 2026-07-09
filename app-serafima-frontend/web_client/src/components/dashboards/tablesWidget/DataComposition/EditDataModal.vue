<template>
  <q-dialog v-model:model-value="isShow" class="edit-data-dialog" persistent>
    <q-card class="edit-data-dialog__card">
      <div class="q-pa-md">
        <q-card-section class="q-py-none">
          <div class="text-h5">
            Окно редактирования {{ '"' + currentItemToEdit?.name + '"' ?? '' }}
          </div>
        </q-card-section>
        <q-card-section>
          <q-form @submit="onSubmit" class="q-gutter-y-md">
            <q-input
              v-model="currentItemToEditData.value"
              outlined
              color="accent"
              label="Значение"
              :rules="[(val) => (val && val.length > 0) || 'Введите значение']"
            />

            <q-input
              v-model="currentItemToEditData.link"
              outlined
              color="accent"
              label="Ссылка"
              type="textarea"
              input-style="resize: none;"
              :rules="[(val) => (val && val.length > 0) || 'Введите ссылку']"
            />

            <div class="q-mt-md flex justify-between">
              <q-btn type="submit" label="Записать" color="accent" />
              <q-btn v-close-popup label="Закрыть" color="secondary" />
            </div>
          </q-form>
        </q-card-section>
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { DataCompositionItem } from 'src/api/dashboard/models';
import { updateDataCompositionById } from 'src/api/dashboard/api';

const emit = defineEmits(['update:model-value', 'reload']);

const props = defineProps<{
  modelValue: boolean;
  currentItemToEdit: DataCompositionItem | undefined;
}>();

const isShow = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:model-value', value),
});

const currentItemToEditData = ref<{
  link: string;
  value: string;
}>({
  link: '',
  value: '',
});

const onSubmit = async () => {
  await updateDataCompositionById(
    currentItemToEditData.value,
    props.currentItemToEdit?.id ?? 0,
  );

  emit('reload');
};
</script>

<style scoped lang="scss">
.edit-data-dialog__card {
  min-width: 1000px;
}

.edit-data-dialog__footer {
  position: sticky;
  bottom: 0;
  left: 0;
  width: 100%;
  background-color: $bg;
  border-top: 1px solid $stroke;
}
</style>
