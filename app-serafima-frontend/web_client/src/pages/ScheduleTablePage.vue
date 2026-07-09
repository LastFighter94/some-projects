<template>
  <q-page class="full-height">
    <div class="q-pa-lg flex justify-end">
      <q-btn
        v-if="isScheduleCreateAllowed === true"
        :to="{ name: 'schedule-new' }"
        color="accent"
        label="Создать расписание"
        no-caps
        unelevated
      />
    </div>
    <div class="q-px-lg q-pb-lg">
      <ErrorData v-if="error" :error="error" />
      <q-table
        v-else
        :rows="tableData"
        :columns="columns"
        :pagination="{ rowsPerPage: 10 }"
        :loading="isLoading"
        row-key="id"
        class="app-table text-primary text-weight-normal"
        separator="cell"
        flat
        bordered
      >
        <template #body-cell-action="props">
          <q-td :props="props" @click.stop>
            <MoreMenu
              :items="actionOptions"
              :payload="props.row"
              @select="handleMenuSelect"
            />
          </q-td>
        </template>
        <template #no-data="{ message }">
          <TableNoData :message="message" />
        </template>
      </q-table>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';

import { useMainStore } from 'stores/mainStore';

import {
  fetchSchedules,
  deleteSchedule,
  createScheduleNewVersion,
} from 'src/api/schedule/api';

import { useNotify } from 'src/composables/useNotify';
import { usePermissions } from 'src/composables/usePermissions';

import {
  getColumn,
  getColumnAction,
  getColumnDate,
} from 'src/common/tablesHelper';

import { actions, ISchedule, MenuAction } from 'src/api/schedule/models';

const router = useRouter();
const mainStore = useMainStore();
const { notifyError, notifySuccess } = useNotify();
const { isUserHasPermission } = usePermissions();

const columns = [
  getColumnAction('action'),
  getColumn('name', {
    label: 'Название',
    style: 'max-width: 700px; white-space: pre-wrap; word-break: break-all;',
  }),
  getColumnDate('start_date', { label: 'Дата начала', style: 'width: 100px;' }),
  getColumnDate('end_date', {
    label: 'Дата окончания',
    style: 'width: 100px;',
  }),
];

const isLoading = ref(false);
const error = ref<null | unknown>(null);
const tableData = ref<ISchedule[]>([]);

const investmentProjectId = computed(() => mainStore.investmentProjectId);
const isScheduleCreateAllowed = computed(() =>
  isUserHasPermission('schedule_create'),
);
const isScheduleEditAllowed = computed(() =>
  isUserHasPermission('schedule_edit'),
);
const isScheduleDeleteAllowed = computed(() =>
  isUserHasPermission('schedule_delete'),
);

const actionOptions = computed(() => [
  {
    label: 'Редактировать',
    action: actions.edit,
    icon: 'edit',
    hidden: () => isScheduleEditAllowed.value === false,
  },
  {
    label: 'Создать новую версию',
    action: actions.newVersion,
    icon: 'content_copy',
    hidden: () => isScheduleCreateAllowed.value === false,
  },
  {
    label: 'Задачи',
    action: actions.tasks,
    icon: 'event',
  },
  {
    label: 'Удалить',
    action: actions.delete,
    icon: 'delete_outline',
    color: 'negative',
    hidden: () => isScheduleDeleteAllowed.value === false,
  },
]);

const fetchData = async () => {
  isLoading.value = true;

  try {
    const response = await fetchSchedules({
      investmentProjectId: investmentProjectId.value,
    });

    tableData.value = response?.items ?? [];
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  } finally {
    isLoading.value = false;
  }
};

const handleOpenEdit = (row: ISchedule) => {
  router.push({ name: 'schedule-edit', params: { id: row.id } });
};

const handleOpenTasks = (row: ISchedule) => {
  router.push({ name: 'schedule-edit-tasks', params: { id: row.id } });
};

const handleDelete = async (row: ISchedule) => {
  const { id } = row;

  isLoading.value = true;

  try {
    await deleteSchedule({
      id: Number(id),
      investmentProjectId: investmentProjectId.value,
    });

    fetchData();

    notifySuccess('Расписание успешно удалено');
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');

    isLoading.value = false;
  }
};

const handleCreateNewVersion = async (row: ISchedule) => {
  const { id: cheduleId } = row;

  isLoading.value = true;

  try {
    await createScheduleNewVersion({
      id: Number(cheduleId),
      investmentProjectId: investmentProjectId.value,
    });

    fetchData();
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');

    isLoading.value = false;
  }
};

const handleMenuSelect = (key: MenuAction, row: ISchedule): void => {
  const action = actions[key];

  if (!action) {
    return;
  }

  switch (key) {
    case actions.edit:
      handleOpenEdit(row);

      break;

    case actions.newVersion:
      handleCreateNewVersion(row);

      break;

    case actions.delete:
      handleDelete(row);

      break;

    case actions.tasks:
      handleOpenTasks(row);

      break;
    default:
      console.warn('Action not found');
  }
};

onMounted(fetchData);
</script>

<style scoped lang="scss"></style>
