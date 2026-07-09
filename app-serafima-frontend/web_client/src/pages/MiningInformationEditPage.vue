<template>
  <q-page class="full-height">
    <ser-breadcrumbs>
      <q-breadcrumbs>
        <q-breadcrumbs-el
          label="Справка добычи УВС"
          to="/mining-information"
          icon="table_chart"
        />
        <q-breadcrumbs-el :label="String(pageTitle)" />
      </q-breadcrumbs>
    </ser-breadcrumbs>
    <div class="q-pa-lg mining-information-edit-page">
      <q-form
        @submit="handleSubmit"
        class="q-gutter-y-md mining-information-edit-page__form"
      >
        <q-select
          v-model="formValues.group_id"
          :options="groupOptions"
          option-label="title"
          option-value="id"
          label="Группа"
          color="accent"
          emit-value
          map-options
          outlined
        />
        <q-input
          v-model="formValues.bonus_indicators"
          outlined
          color="accent"
          label="Показатели премирования"
        />
        <q-input
          v-model="formValues.bonus_size"
          outlined
          color="accent"
          label="Размер премии"
        />
        <q-input
          v-model="formValues.unit_ism"
          outlined
          color="accent"
          label="Единицы измерения"
        />
        <q-input
          v-model="formValues.bonus_percentage"
          outlined
          color="accent"
          label="Процент премирования"
        />
        <q-input
          v-model="formValues.plan"
          outlined
          color="accent"
          label="План"
        />
        <q-input
          v-model="formValues.fact"
          outlined
          color="accent"
          label="Факт"
        />
        <q-input
          v-model="formValues.completion_percentage"
          outlined
          color="accent"
          label="Выполнение, %"
        />
        <q-input
          v-model="formValues.responsible_user_1"
          outlined
          color="accent"
          label="Ответственный"
        />
        <q-input
          v-model="formValues.reasons_not_execution"
          outlined
          color="accent"
          label="Причины невыполнения"
        />
        <q-input
          v-model="formValues.punishment_id_user"
          outlined
          color="accent"
          label="Применение дисциплинарного наказания, ФИО"
        />
        <q-input
          v-model="formValues.percentage_reduction"
          outlined
          color="accent"
          label="Применение дисциплинарного наказания, % сниж. премии"
        />
        <q-input
          v-model="formValues.lessons_learned"
          outlined
          color="accent"
          label="Извлеченные уроки"
        />
        <q-input
          v-model="formValues.events_lessons_learned"
          outlined
          color="accent"
          label="Мероприятия по рез.извлеченных уроков"
        />
        <q-input
          v-model="formValues.responsible_user_2"
          outlined
          color="accent"
          label="Ответственный"
        />
        <ser-input-date v-model="formValues.validity_period_1" label="Срок" />
        <q-input
          v-model="formValues.compensatory_measures"
          outlined
          color="accent"
          label="Мероприятия направленные на компенсацию невыполнения показателя"
        />
        <q-input
          v-model="formValues.responsible_user_3"
          outlined
          color="accent"
          label="Ответственный"
        />

        <ser-input-date v-model="formValues.validity_period_2" label="Срок" />
        <q-input
          v-model="formValues.note"
          outlined
          color="accent"
          label="Примечание"
          type="textarea"
        />
        <div class="text-right">
          <q-btn
            type="submit"
            label="Сохранить"
            color="accent"
            :loading="isLoading"
          />
        </div>
      </q-form>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { useMainStore } from 'stores/mainStore';
import { useStore } from 'src/stores/useStore';
import { useNotify } from 'src/composables/useNotify';

import {
  createMiningInformation,
  fetchMiningInformationById,
  updateMiningInformation,
} from 'src/api/miningInformation/api';
import { fetchMiningInformationGroups } from 'src/api/miningInformationGroups/api';

import {
  MiningInformation,
  MiningInformationBody,
} from 'src/api/miningInformation/models';
import { MiningInformationGroup } from 'src/api/miningInformationGroups/models';

const route = useRoute();
const router = useRouter();
const mainStore = useMainStore();
const { loadingStore } = useStore();
const { notifyError, notifySuccess } = useNotify();

const isLoading = ref(false);
const groupOptions = ref<MiningInformationGroup[]>([]);
const formValues = ref({
  group_id: null,
  bonus_indicators: '',
  bonus_size: '',
  unit_ism: '',
  bonus_percentage: '0',
  plan: '',
  fact: '',
  completion_percentage: '0',
  responsible_user_1: '',
  reasons_not_execution: '',
  punishment_id_user: '',
  percentage_reduction: '0',
  lessons_learned: '',
  events_lessons_learned: '',
  responsible_user_2: '',
  validity_period_1: '',
  compensatory_measures: '',
  responsible_user_3: '',
  validity_period_2: '',
  note: '',
});

const itemId = computed(() => route.params.id);
const pageTitle = computed(() => itemId.value || 'Добавить запись');

const transformDataForSubmit = (data: MiningInformationBody) =>
  Object.keys(data).reduce((accum, key) => {
    const value = data[key as keyof MiningInformationBody];

    if (['validity_period_1', 'validity_period_2'].includes(key)) {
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
  }, {}) as MiningInformationBody;

const handleUpdate = async () => {
  isLoading.value = true;

  try {
    const payload = transformDataForSubmit(formValues.value);

    await updateMiningInformation(String(itemId.value), payload);

    notifySuccess('Запись успешно изменена');

    router.push('/mining-information');
  } catch (e) {
    notifyError(e, 'Произошла ошибка');
  } finally {
    isLoading.value = false;
  }
};

const handleCreate = async () => {
  isLoading.value = true;

  try {
    const { investmentProjectId } = mainStore;
    const payload = transformDataForSubmit(formValues.value);

    await createMiningInformation({
      ...payload,
      investment_project_id: investmentProjectId,
    });

    notifySuccess('Запись успешно сохранена');

    router.push('/mining-information');
  } catch (e) {
    notifyError(e, 'Произошла ошибка');
  } finally {
    isLoading.value = false;
  }
};

const isValidForm = (): string[] => {
  const arrErrStr: string[] = [];
  if (formValues.value.punishment_id_user !== '') {
    if (
      formValues.value.validity_period_2 === '' ||
      formValues.value.validity_period_1 === ''
    ) {
      arrErrStr.push('Заполните поля - срок');
    }
  }
  return arrErrStr;
};

const handleSubmit = () => {
  if (isValidForm().length > 0) {
    const errStr: string = isValidForm().join(', ');
    notifyError('', errStr);
    return;
  }

  if (itemId.value) {
    handleUpdate();

    return;
  }

  handleCreate();
};

const setFormValues = (data: MiningInformation) => {
  const availableKeys = Object.keys(formValues.value);

  formValues.value = availableKeys.reduce((accum, key) => {
    if (key === 'group_id') {
      const value = data.group?.id;

      return {
        ...accum,
        group_id: value || null,
      };
    }

    const value = data[key as keyof MiningInformation];

    if (!value) {
      return {
        ...accum,
        [key]: formValues.value[key as keyof typeof formValues.value],
      };
    }

    return {
      ...accum,
      [key]: value,
    };
  }, {}) as typeof formValues.value;
};

const handleFetchData = async () => {
  const { data } = await fetchMiningInformationById(String(itemId.value));

  if (data && Array.isArray(data) && data.length > 0) {
    setFormValues(data[0]);
  }

  loadingStore.stopLoading();
};

const init = async () => {
  loadingStore.startLoading();

  const { data: tableData } = await fetchMiningInformationGroups();

  groupOptions.value = tableData ?? [];

  if (!itemId.value) {
    loadingStore.stopLoading();

    return;
  }

  handleFetchData();
};

onMounted(init);
</script>

<style scoped lang="scss">
.mining-information-edit-page__form {
  width: 100%;
  max-width: 768px;
}
</style>
