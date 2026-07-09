<template>
  <q-dialog :model-value="true" persistent>
    <q-card class="q-pa-md" style="width: 500px">
      <q-card-section class="q-pt-none">
        <div v-if="props.item?.id" class="text-h5">Изменение</div>
        <div v-else class="text-h5">Создание</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit="onSubmit" class="q-gutter-y-md">
          <ser-input
            v-model="form.title"
            label="Направление"
            required="Обязательно для заполнения"
          />
          <q-checkbox v-model="form.is_archived" label="Архивное" />

          <div class="q-mt-md flex justify-end q-gutter-x-md">
            <q-btn
              unelevated
              type="submit"
              label="Записать"
              color="accent"
              :loading="isSubmitting"
              :disable="isSubmitting"
            />
            <q-btn
              unelevated
              v-close-popup
              label="Закрыть"
              color="secondary"
              :disable="isSubmitting"
            />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { Directions, DirectionsBody } from 'src/api/directions/models';

import { ref } from 'vue';

const emit = defineEmits(['create', 'update', 'close']);

const props = defineProps<{
  item?: Directions | null;
}>();

const isSubmitting = ref(false);

const form = ref<DirectionsBody>({
  title: props.item?.title || '',
  is_archived: props.item?.is_archived || false,
});

function onSubmit() {
  isSubmitting.value = true;
  if (props.item?.id) {
    emit('update', props.item.id, form.value);
  } else {
    emit('create', form.value);
  }
  emit('close');
}
</script>

<style scoped lang="scss"></style>
