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
            v-model="form.login"
            label="Логин"
            required="Обязательно для заполнения"
          />
          <ser-input v-model="form.work_email" label="Рабочий email" />
          <ser-input
            v-model="form.email"
            label="Email"
            required="Обязательно для заполнения"
          />
          <ser-input
            v-model="form.last_name"
            label="Фамилия"
            required="Обязательно для заполнения"
          />
          <ser-input
            v-model="form.first_name"
            label="Имя"
            required="Обязательно для заполнения"
          />
          <ser-input
            v-model="form.patronymic"
            label="Отчество"
            required="Обязательно для заполнения"
          />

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
import { User, UserBody } from 'src/api/responsibleUsers/models';

import { ref } from 'vue';

const emit = defineEmits(['create', 'update', 'close']);

const props = defineProps<{
  item?: User | null;
}>();

const isSubmitting = ref(false);

const form = ref<UserBody>({
  login: props.item?.login || '',
  work_email: props.item?.work_email || '',
  email: props.item?.email || '',
  first_name: props.item?.first_name || '',
  last_name: props.item?.last_name || '',
  patronymic: props.item?.patronymic || '',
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
