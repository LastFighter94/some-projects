<template>
  <q-dialog
    :model-value="active"
    class="schedule-task-edit-form-dialog"
    @update:model-value="handleUpdateModelValue"
  >
    <q-card class="schedule-task-edit-form-dialog__card">
      <q-card-section>
        <div class="text-h6">{{ pageTitle }}</div>
      </q-card-section>

      <q-form @submit="onSubmit" class="q-pa-lg schedule-task-edit-form">
        <q-card-section class="q-pt-none">
          <div class="schedule-task-edit-form__content">
            <div class="schedule-task-edit-form__row">
              <div class="schedule-task-edit-form__col">
                <ser-input
                  :model-value="scheduleData?.name || ''"
                  label="Расписание"
                  disabled
                />
              </div>
              <div class="schedule-task-edit-form__col">
                <ser-input
                  :model-value="scheduleData?.start_date || ''"
                  label="Дата начала расписания"
                  disabled
                />
              </div>
              <div class="schedule-task-edit-form__col">
                <ser-input
                  :model-value="scheduleData?.end_date || ''"
                  label="Дата окончания расписания"
                  disabled
                />
              </div>
            </div>
            <div class="schedule-task-edit-form__row">
              <div
                class="schedule-task-edit-form__col schedule-task-edit-form__col-66"
              >
                <ser-input
                  v-model="formValues.task_name"
                  label="Название задачи"
                  :required="
                    isMassEdit === true ? false : 'Введите название задачи'
                  "
                  :disabled="isMassEdit === true"
                />
              </div>
              <div class="schedule-task-edit-form__col">
                <ser-select
                  v-model="formValues.type"
                  :options="SCHEDULE_TASK_TYPES"
                  label="Тип выполнения"
                  map-options
                  emit-value
                  :max-lenght="100"
                  :rules="
                    isMassEdit === true
                      ? []
                      : [(val) => !!val || 'Укажите тип выполнения']
                  "
                />
              </div>
            </div>
            <div class="schedule-task-edit-form__row">
              <template v-if="[null, 'working_day'].includes(formValues.type)">
                <div class="schedule-task-edit-form__col">
                  <ser-input
                    v-model="formValues.nth_working_day"
                    label="Номер рабочего дня"
                    :disabled="formValues.type === null"
                    :required="isMassEdit === true ? false : 'Укажите значение'"
                  />
                </div>
                <div class="schedule-task-edit-form__col">
                  <ser-input
                    v-model="formValues.duration_days"
                    label="Продолжительность"
                    :disabled="formValues.type === null"
                    :required="isMassEdit === true ? false : 'Укажите значение'"
                  />
                </div>
              </template>
              <template v-else>
                <div class="schedule-task-edit-form__col">
                  <ser-input-date
                    v-model="formValues.base_start_day"
                    :date-options="(date) => isDayEnabled(date)"
                    :cover="false"
                    :required="
                      isMassEdit === true
                        ? false
                        : 'Укажите дату начала выполнения'
                    "
                    :loading="isInputDateLoading"
                    :disabled="isInputDateLoading"
                    label="Дата начала выполнения"
                  />
                </div>

                <div class="schedule-task-edit-form__col">
                  <ser-input-date
                    v-model="formValues.base_end_day"
                    :date-options="(date) => isDayEnabled(date)"
                    :cover="false"
                    :required="
                      isMassEdit === true
                        ? false
                        : 'Укажите плановую дату завершения'
                    "
                    :loading="isInputDateLoading"
                    :disabled="isInputDateLoading"
                    label="Плановая дата завершения"
                  />
                </div>
              </template>
              <div class="schedule-task-edit-form__col">
                <ser-select
                  v-model="formValues.period"
                  :options="SCHEDULE_TASK_PERIODS"
                  label="Периодичность выполнения"
                  map-options
                  emit-value
                  :rules="
                    isMassEdit === true
                      ? []
                      : [(val) => !!val || 'Укажите периодичность выполнения']
                  "
                />
              </div>
            </div>
            <div class="schedule-task-edit-form__row">
              <div class="schedule-task-edit-form__col">
                <ser-select
                  v-model="formValues.monitoring_catalog_id"
                  :options="monitoringOptions"
                  label="Мониторинг"
                  map-options
                  emit-value
                  :rules="
                    isMassEdit === true
                      ? []
                      : [(val) => !!val || 'Укажите источник данных']
                  "
                  :loading="isDictionariesLoading"
                  :disabled="isDictionariesLoading"
                />
              </div>
              <div class="schedule-task-edit-form__col">
                <ser-select
                  v-model="formValues.data_source"
                  :options="SCHEDULE_TASK_SOURCES"
                  label="Источник данных"
                  map-options
                  emit-value
                  :rules="
                    isMassEdit === true
                      ? []
                      : [(val) => !!val || 'Укажите источник данных']
                  "
                />
              </div>
              <div class="schedule-task-edit-form__col">
                <ser-input
                  v-model="formValues.source_details"
                  label="Дополнительные данные об источнике"
                />
              </div>
            </div>
            <div class="schedule-task-edit-form__row">
              <div class="schedule-task-edit-form__col">
                <ser-select
                  v-model="formValues.responsible_user_ids"
                  :options="userOptions"
                  :loading="isUsersDictionaryLoading"
                  :disabled="isUsersDictionaryLoading"
                  label="Список исполнителей"
                  multiple
                  map-options
                  emit-value
                />
              </div>
              <div class="schedule-task-edit-form__col">
                <ser-select
                  v-model="formValues.owner_user_ids"
                  :options="userOptions"
                  :loading="isUsersDictionaryLoading"
                  :disabled="isUsersDictionaryLoading"
                  label="Список руководителей"
                  multiple
                  map-options
                  emit-value
                />
              </div>
              <div class="schedule-task-edit-form__col">
                <div class="text-weight-medium text-secondary">
                  Обязательно для всех
                </div>
                <div class="q-gutter-sm">
                  <q-radio
                    v-model="formValues.is_required"
                    :val="true"
                    label="Да"
                  />
                  <q-radio
                    v-model="formValues.is_required"
                    :val="false"
                    label="Нет"
                  />
                </div>
              </div>
            </div>
            <div
              v-if="isFilePathFieldVisible === true"
              class="schedule-task-edit-form__row"
            >
              <div
                class="schedule-task-edit-form__col schedule-task-edit-form__col-66"
              >
                <ser-select
                  v-model="formValues.file_path"
                  :options="[]"
                  :loading="isNextcloudDictionaryLoading"
                  :disabled="isNextcloudDictionaryLoading"
                  :rules="[(val) => !!val || 'Укажите каталог']"
                  clearable
                  label="Каталог для документов"
                  @click="handleOpenNextcloudDirectoryDialog"
                />
              </div>
              <div class="schedule-task-edit-form__col">
                <ser-input
                  v-model="formValues.update_method"
                  label="Метод обновления графиков"
                />
              </div>
            </div>
          </div>
        </q-card-section>

        <q-card-actions :align="'right'">
          <q-btn
            color="blue-grey-4"
            label="Отмена"
            no-caps
            unelevated
            @click="() => handleUpdateModelValue(false)"
          />
          <q-btn
            :loading="isSubmitLoading"
            :disable="isSubmitLoading"
            color="accent"
            label="Сохранить"
            type="submit"
            no-caps
            unelevated
          />
        </q-card-actions>
      </q-form>
    </q-card>
    <ScheduleTaskNextcloudDirectoryDialog
      v-model="formValues.file_path"
      v-model:active="isNextcloudDialogOpen"
      :directories="nextcloudDirectories"
    />
  </q-dialog>
</template>

<script setup lang="ts">
import { ref, toRef, computed, onMounted, watch } from 'vue';
import dayjs from 'dayjs';

import { useMainStore } from 'stores/mainStore';
import { useStore } from 'src/stores/useStore';

import {
  createScheduleTask,
  updateScheduleTask,
  massUpdateScheduleTask,
} from 'src/api/scheduleTasks/api';
import { fetchOilCategory } from 'src/api/dashboard/api';
import { fetchResponsibleUsersData } from 'src/api/responsibleUsers/api';
import { fetchBusinessCalendar } from 'src/api/businessCalendar/api';
import { fetchNextcloudDirectories } from 'src/api/nextcloud/api';

import { useNotify } from 'src/composables/useNotify';

import { isEmptyValue } from 'src/common/isEmptyValue';
import { getUserFullName } from 'src/common/formatText';
import { sortAlphabeticallyByKey } from 'src/common/sort';

import { ISchedule } from 'src/api/schedule/models';
import {
  IScheduleTaskResponse,
  SCHEDULE_TASK_TYPES,
  SCHEDULE_TASK_PERIODS,
  SCHEDULE_TASK_SOURCES,
  IScheduleTask,
} from 'src/api/scheduleTasks/models';
import { IBusinessCalendar } from 'src/api/businessCalendar/models';
import { INextcloudDirectories } from 'src/api/nextcloud/models';

const SCHEDULE_DATE_FIELDS = ['start_date', 'end_date'];
const TASK_DATE_FIELDS = ['base_start_day', 'base_end_day'];
const TASK_NUMBER_FIELDS = ['nth_working_day', 'duration_days'];
const INIT_FORM_VALUES: IScheduleTask = {
  task_name: '',
  type: null,
  base_start_day: '',
  base_end_day: '',
  nth_working_day: '',
  duration_days: '1',
  period: null,
  monitoring_catalog_id: null,
  is_required: true,
  data_source: null,
  source_details: '',
  responsible_user_ids: [],
  owner_user_ids: [],
  file_path: null,
  update_method: '',
};

interface SelectOption {
  label: string;
  value: number;
}

const props = withDefaults(
  defineProps<{
    active?: boolean;
    task: IScheduleTask | null;
    schedule?: ISchedule;
    ids?: number[];
  }>(),
  {
    active: false,
  },
);

const emit = defineEmits(['update:modelValue', 'on-submit-success']);

const { notifyError, notifySuccess } = useNotify();
const { loadingStore } = useStore();
const mainStore = useMainStore();

const formValuesReadOnly = toRef(props, 'task');

const isSubmitLoading = ref(false);
const isDictionariesLoading = ref(false);
const isUsersDictionaryLoading = ref(false);
const isNextcloudDictionaryLoading = ref(false);
const isNextcloudDialogOpen = ref(false);
const userOptions = ref<SelectOption[]>([]);
const monitoringOptions = ref<{ value: number; label: string }[]>([]);
const nextcloudDirectories = ref<INextcloudDirectories>();
const weekends = ref<string[]>();
const rawData = ref<IScheduleTask | null>(null);
const formValues = ref<IScheduleTask>({
  ...INIT_FORM_VALUES,
});

const scheduleData = computed(() => {
  if (!props.schedule) {
    return null;
  }

  const availableKeys = Object.keys(props.schedule);

  const result = availableKeys.reduce((accum, key) => {
    const value = props.schedule
      ? props.schedule[key as keyof ISchedule]
      : null;

    if (SCHEDULE_DATE_FIELDS.includes(key) === true) {
      return {
        ...accum,
        [key]: dayjs(value).format('DD.MM.YYYY'),
      };
    }

    return {
      ...accum,
      [key]: value,
    };
  }, {} as ISchedule);

  return result;
});
const scheduleId = computed(() => props.schedule?.id);
const taskId = computed(() => props.task?.id);
const isEdit = computed(() => Boolean(taskId.value));
const isCopy = computed(() => props.task && !props.task.id);
const isMassEdit = computed(() => props.ids && props.ids.length > 0);
const pageTitle = computed(() => {
  if (isMassEdit.value === true) {
    return 'Массовое редактирование';
  }

  if (isEdit.value === true) {
    if (rawData.value) {
      return rawData.value.task_name;
    }

    return String(taskId.value);
  }

  return 'Создать задачу';
});
const isInputDateLoading = computed(
  () =>
    formValues.value.type === 'month_date_calendar' &&
    isDictionariesLoading.value === true,
);
const investmentProjectId = computed(() => mainStore.investmentProjectId);
const isFilePathFieldVisible = computed(
  () => formValues.value.data_source === 'uploaded_document',
);

const handleOpenNextcloudDirectoryDialog = () => {
  if (isNextcloudDictionaryLoading.value === true) {
    return;
  }

  isNextcloudDialogOpen.value = true;
};

const handleUpdateModelValue = (value: boolean) => {
  emit('update:modelValue', value);
};

const isDayEnabled = (date: string) => {
  if (formValues.value.type !== 'month_date_calendar') {
    return true;
  }

  if (weekends.value?.includes(date) === true) {
    return false;
  }

  return true;
};

const transformDataForSubmit = (data: IScheduleTask) =>
  Object.keys(data).reduce((accum, key) => {
    const value = data[key as keyof IScheduleTask];

    if (TASK_DATE_FIELDS.includes(key)) {
      if (data.type === 'working_day') {
        return {
          ...accum,
          [key]: null,
        };
      }

      const date = String(value);
      const [day] = date.split('.');

      return {
        ...accum,
        [key]: Number(day),
      };
    }

    if (TASK_NUMBER_FIELDS.includes(key)) {
      if (data.type !== 'working_day') {
        return {
          ...accum,
          [key]: null,
        };
      }

      return {
        ...accum,
        [key]: Number(value),
      };
    }

    if (key === 'file_path' && data.data_source !== 'uploaded_document') {
      return {
        ...accum,
        [key]: null,
      };
    }

    return {
      ...accum,
      [key]: value,
    };
  }, {}) as IScheduleTask;

const transformDataForMassUpdate = (data: IScheduleTask) =>
  Object.keys(data).reduce((accum, key) => {
    const value = data[key as keyof IScheduleTask];

    if (isEmptyValue(value) === true || value === 0) {
      // if (isEmptyValue(value) || value === 0 || key !== 'update_method') {
      return accum;
    }

    return {
      ...accum,
      [key]: value,
    };
  }, {}) as IScheduleTask;

const handleDropForm = () => {
  rawData.value = null;

  formValues.value = { ...INIT_FORM_VALUES };
};

const handleSubmitSuccess = () => {
  handleDropForm();

  emit('on-submit-success');
};

const handleCreate = async () => {
  isSubmitLoading.value = true;

  try {
    const payload = transformDataForSubmit(formValues.value);

    if (isMassEdit.value === true) {
      const massUpdatePayload = transformDataForMassUpdate(payload);

      await massUpdateScheduleTask({
        scheduleId: Number(scheduleId.value),
        investmentProjectId: investmentProjectId.value,
        ids: props.ids ? props.ids.map((id) => Number(id)) : [],
        payload: massUpdatePayload,
      });

      notifySuccess('Изменения успешно сохранены');

      handleSubmitSuccess();

      return;
    }

    await createScheduleTask({
      scheduleId: Number(scheduleId.value),
      investmentProjectId: investmentProjectId.value,
      payload,
    });

    notifySuccess('Задача успешно создана');

    handleSubmitSuccess();
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  } finally {
    isSubmitLoading.value = false;
  }
};

const handleUpdate = async () => {
  isSubmitLoading.value = true;

  try {
    const payload = transformDataForSubmit(formValues.value);

    await updateScheduleTask({
      scheduleId: Number(scheduleId.value),
      investmentProjectId: investmentProjectId.value,
      id: Number(taskId.value),
      payload,
    });

    notifySuccess('Задача успешно изменена');

    handleSubmitSuccess();
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  } finally {
    isSubmitLoading.value = false;
  }
};

const onSubmit = () => {
  if (isEdit.value === false || isCopy.value === true) {
    handleCreate();

    return;
  }

  handleUpdate();
};

const transformDataForFront = (payload: IScheduleTaskResponse) => {
  const {
    task_name: taskName,
    type,
    period,
    start_date: startDate,
    plan_end_date: planEndDate,
    nth_working_day: nthWorkingDay,
    duration_days: durationDays,
    monitoring_catalog: monitoringCatalog,
    is_required: isRequired,
    data_source: dataSource,
    source_details: sourceDetails,
    responsibilities,
    owners,
    file_path: filePath,
    update_method: updateMethod,
  } = payload;

  return {
    task_name: taskName,
    type,
    period,
    base_start_day: dayjs(String(startDate)).format('DD.MM.YYYY'),
    base_end_day: dayjs(String(planEndDate)).format('DD.MM.YYYY'),
    nth_working_day: nthWorkingDay ? String(nthWorkingDay) : '',
    duration_days: durationDays ? String(durationDays) : '',
    monitoring_catalog_id: monitoringCatalog?.id,
    is_required: isRequired,
    data_source: dataSource,
    source_details: sourceDetails,
    responsible_user_ids: responsibilities?.map(({ id }) => id),
    owner_user_ids: owners?.map(({ id }) => id),
    file_path: filePath || '',
    update_method: updateMethod,
  };
};

const fetchUsersDictionary = async () => {
  isUsersDictionaryLoading.value = true;

  const { users } = await fetchResponsibleUsersData();

  const result = users.map((item) => ({
    value: Number(item.id),
    label: getUserFullName(item),
  }));

  userOptions.value = sortAlphabeticallyByKey(
    result,
    'label',
  ) as unknown as SelectOption[];

  isUsersDictionaryLoading.value = false;
};

const fetchNextcloudDictionary = async () => {
  isNextcloudDictionaryLoading.value = true;

  const { folders } = await fetchNextcloudDirectories();

  nextcloudDirectories.value = folders;

  isNextcloudDictionaryLoading.value = false;
};

const fetchDictionaries = async () => {
  isDictionariesLoading.value = true;

  const promises = [
    fetchOilCategory('monitoring'),
    fetchBusinessCalendar(true),
  ];

  const result = await Promise.all(promises);

  const [{ data: monitoringData }, { items: weekendsData }] = result as [
    { data: { id: number; full_name: string }[] },
    { items: IBusinessCalendar[] },
  ];

  monitoringOptions.value = monitoringData.map((item) => ({
    value: item.id,
    label: item.full_name,
  }));

  weekends.value = weekendsData.map(({ bc_date: date }) =>
    date.replaceAll('-', '/'),
  );

  isDictionariesLoading.value = false;
};

const init = async () => {
  loadingStore.startLoading();

  try {
    fetchDictionaries();
    fetchUsersDictionary();
    fetchNextcloudDictionary();
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  } finally {
    loadingStore.stopLoading();
  }
};

onMounted(init);

watch(formValuesReadOnly, () => {
  if (formValuesReadOnly.value === null) {
    handleDropForm();

    return;
  }

  const value = { ...formValuesReadOnly.value } as IScheduleTaskResponse;
  const result = transformDataForFront({ ...value });

  rawData.value = value;
  formValues.value = result;
});
</script>

<style scoped>
.schedule-task-edit-form-dialog__card {
  width: 1280px;
  max-width: 80vw;
}

.schedule-task-edit-form__content {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 1280px;
}

.schedule-task-edit-form__row {
  display: flex;
  flex-wrap: wrap;
  margin: 0 -8px;
}

.schedule-task-edit-form__col {
  width: 33.33%;
  padding: 0 8px;
}

.schedule-task-edit-form__col-66 {
  width: 66.66%;
}

.schedule-task-edit-form__readonly-field {
  position: relative;
}

.schedule-task-edit-form__readonly-field:after {
  content: '';
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.schedule-task-edit-form__readonly-field:not(
    .schedule-task-edit-form__readonly-field--disabled
  ):after {
  cursor: pointer;
}
</style>
