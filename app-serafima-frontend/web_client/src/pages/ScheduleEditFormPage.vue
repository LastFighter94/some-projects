<template>
  <q-form @submit="onSubmit" class="q-pa-lg schedule-form">
    <ser-input
      v-model="formValues.name"
      label="Название"
      required="Введите название"
    />
    <ser-input-date
      v-model="formValues.start_date"
      :cover="false"
      label="Дата начала"
      required="Укажите дату начала"
    />
    <ser-input-date
      v-model="formValues.end_date"
      :cover="false"
      label="Дата окончания"
      required="Укажите дату окончания"
    />
    <div class="flex justify-end">
      <q-btn
        color="accent"
        label="Сохранить"
        type="submit"
        no-caps
        unelevated
      />
    </div>
  </q-form>
</template>

<script setup lang="ts">
import { ref, toRef, computed, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import dayjs from 'dayjs';

import { useMainStore } from 'stores/mainStore';

import { createSchedule, editSchedule } from 'src/api/schedule/api';

import { useNotify } from 'src/composables/useNotify';

import { ISchedule } from 'src/api/schedule/models';

const DATE_FIELDS = ['start_date', 'end_date'];

const props = defineProps<{ schedule?: ISchedule }>();

const route = useRoute();
const router = useRouter();
const { notifyError, notifySuccess } = useNotify();
const mainStore = useMainStore();

const formValues = ref<ISchedule>({
  name: '',
  start_date: '',
  end_date: '',
});

const formValuesReadOnly = toRef(props, 'schedule');

const itemId = computed(() => route.params.id);
const isEdit = computed(() => Boolean(itemId.value));
const investmentProjectId = computed(() => mainStore.investmentProjectId);

const transformDataForSubmit = (data: ISchedule) =>
  Object.keys(data).reduce((accum, key) => {
    const value = data[key as keyof ISchedule];

    if (DATE_FIELDS.includes(key)) {
      const date = String(value);

      return {
        ...accum,
        [key]: date.split('.').reverse().join('-'),
      };
    }

    return {
      ...accum,
      [key]: value,
    };
  }, {}) as ISchedule;

const handleCreate = async () => {
  try {
    const payload = transformDataForSubmit(formValues.value);

    await createSchedule({
      investmentProjectId: investmentProjectId.value,
      payload,
    });

    notifySuccess('Расписание успешно создано');

    router.push({ name: 'schedule-table' });
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  }
};

const handleUpdate = async () => {
  try {
    const payload = transformDataForSubmit(formValues.value);

    await editSchedule({
      id: Number(itemId.value),
      investmentProjectId: investmentProjectId.value,
      payload,
    });

    notifySuccess('Расписание успешно изменено');
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  }
};

const onSubmit = () => {
  if (isEdit.value === false) {
    handleCreate();

    return;
  }

  handleUpdate();
};

const fillFormWithValues = (payload?: ISchedule) => {
  if (!payload) {
    return;
  }

  const availableKeys = Object.keys(formValues.value);

  const result = availableKeys.reduce((accum, key) => {
    const value = payload[key as keyof ISchedule];
    const initValue = formValues.value[key as keyof ISchedule];

    if (!value) {
      return {
        ...accum,
        [key]: initValue,
      };
    }

    if (DATE_FIELDS.includes(key) === true) {
      return {
        ...accum,
        [key]: dayjs(String(value)).format('DD.MM.YYYY'),
      };
    }

    return {
      ...accum,
      [key]: value,
    };
  }, {} as ISchedule);

  formValues.value = result;
};

const init = () => {
  if (isEdit.value === false) {
    return;
  }

  fillFormWithValues(formValuesReadOnly.value);
};

onMounted(init);

watch(formValuesReadOnly, init);
</script>

<style scoped>
.schedule-form {
  width: 100%;
  max-width: 768px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
