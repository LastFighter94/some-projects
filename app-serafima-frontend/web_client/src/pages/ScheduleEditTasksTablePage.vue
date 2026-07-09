<template>
  <div class="q-pa-lg flex justify-end">
    <template v-if="selected?.length > 0">
      <q-btn
        v-if="selected.length > 1"
        icon="edit"
        color="accent"
        label="Редактировать"
        no-caps
        unelevated
        @click="handleMassEdit"
      />
      <q-btn
        icon="delete_outline"
        color="negative"
        label="Удалить"
        class="q-ml-md"
        no-caps
        unelevated
        @click="handleMassDelete"
      />
    </template>
    <q-btn
      v-else-if="isTaskCreateAllowed === true"
      color="accent"
      label="Создать задачу"
      no-caps
      unelevated
      @click="() => handleOpenEditForm()"
    />
  </div>
  <div class="q-px-lg q-pb-lg">
    <ErrorData v-if="error" :error="error" />
    <q-table
      v-else
      v-model:selected="selected"
      :pagination="pagination"
      :rows="tableData"
      :columns="columns"
      :loading="loading || isLoading"
      :rows-per-page-options="[10, 15, 20, 50, 75, 100]"
      row-key="id"
      selection="multiple"
      separator="cell"
      flat
      bordered
      @request="handleUpdatePagination"
      @update:pagination="() => {}"
    >
      <template #body-cell-action="{ row }">
        <q-td>
          <MoreMenu
            :items="actionOptions"
            :payload="row"
            @select="handleMenuSelect"
          />
        </q-td>
      </template>
      <template #body-cell-type="{ value }">
        <q-td> {{ getTaskType(value) }} </q-td>
      </template>
      <template #body-cell-period="{ value }">
        <q-td> {{ getTaskPeriod(value) }} </q-td>
      </template>
      <template #body-cell-monitoring_catalog="{ value }">
        <q-td> {{ value?.full_name }} </q-td>
      </template>
      <template #body-cell-data_source="{ value }">
        <q-td>
          {{ getTaskDataSource(value) }}
        </q-td>
      </template>
      <template #body-cell-is_required="{ value }">
        <q-td>{{ value === true ? 'Да' : 'Нет' }}</q-td>
      </template>
      <template #body-cell-responsibilities="{ value }">
        <q-td>
          <div
            v-if="value && Array.isArray(value) && value.length > 0"
            class="users-list"
          >
            <q-chip
              v-for="item in value"
              :key="item.id"
              color="accent"
              text-color="white"
            >
              {{ getUserFullName(item) }}
            </q-chip>
          </div>
        </q-td>
      </template>
      <template #body-cell-owners="{ value }">
        <q-td>
          <div
            v-if="value && Array.isArray(value) && value.length > 0"
            class="users-list"
          >
            <q-chip
              v-for="item in value"
              :key="item.id"
              color="accent"
              text-color="white"
            >
              {{ getUserFullName(item) }}
            </q-chip>
          </div>
        </q-td>
      </template>
      <template #no-data="{ message }">
        <TableNoData :message="message" />
      </template>
    </q-table>
  </div>
  <ScheduleTaskEditFormDialog
    v-model="isCreateDialogActive"
    :schedule="schedule"
    :task="editTask"
    :ids="massEditIds"
    class="edit-dialog"
    @on-submit-success="handleSubmitSuccess"
  />
</template>

<script setup lang="ts">
import { ref, toRef, computed, watch, onMounted } from 'vue';

import { useMainStore } from 'stores/mainStore';
import { useStore } from 'src/stores/useStore';

import {
  deleteScheduleTask,
  massDeleteScheduleTask,
} from 'src/api/scheduleTasks/api';

import { useNotify } from 'src/composables/useNotify';
import { usePermissions } from 'src/composables/usePermissions';

import {
  getColumn,
  getColumnAction,
  getColumnDate,
} from 'src/common/tablesHelper';
import { getUserFullName } from 'src/common/formatText';

import { ISchedule } from 'src/api/schedule/models';

import {
  actions,
  IScheduleTask,
  MenuAction,
  SCHEDULE_TASK_TYPES,
  SCHEDULE_TASK_PERIODS,
  SCHEDULE_TASK_SOURCES,
} from 'src/api/scheduleTasks/models';

interface IPagination {
  sortBy: string;
  descending: boolean;
  page: number;
  rowsPerPage: number;
  rowsNumber?: number;
}

const columns = [
  getColumnAction('action'),
  getColumn('task_name', { label: 'Название' }),
  getColumn('type', { label: 'Тип выполнения' }),
  getColumn('period', { label: 'Период выполнения' }),
  getColumnDate('start_date', { label: 'Дата начала', style: 'width: 100px' }),
  getColumnDate('plan_end_date', {
    label: 'Плановая дата завершения',
    style: 'width: 100px',
  }),
  getColumn('monitoring_catalog', { label: 'Мониторниг' }),
  getColumn('data_source', { label: 'Источник данных' }),
  getColumn('source_details', { label: 'Доп. данные об источнике' }),
  getColumn('file_path', { label: 'Каталог для документов' }),
  getColumn('is_required', { label: 'Обязательно для всех' }),
  getColumn('responsibilities', { label: 'Ответственные' }),
  getColumn('owners', { label: 'Руководители' }),
];

const props = defineProps<{
  schedule?: ISchedule;
  tasks?: IScheduleTask[];
  loading?: boolean;
  pagination: IPagination;
}>();
const emit = defineEmits(['on-update', 'update:pagination']);

const { notifyError } = useNotify();
const mainStore = useMainStore();
const { userStore } = useStore();
const { isUserHasPermission } = usePermissions();

const isLoading = ref(false);
const error = ref<null | unknown>(null);
const tableData = ref<IScheduleTask[]>([]);
const selected = ref([]);
const isCreateDialogActive = ref(false);
const editTask = ref<IScheduleTask | null>(null);
const massEditIds = ref<number[]>([]);

const tasksReadOnly = toRef(props, 'tasks');

const scheduleId = computed(() => props.schedule?.id);
const investmentProjectId = computed(() => mainStore.investmentProjectId);
const isTaskCreateAllowed = computed(() =>
  isUserHasPermission('schedule_task_create'),
);
const isTaskEditAllowed = computed(() =>
  isUserHasPermission('schedule_task_edit'),
);
const isTaskDeleteAllowed = computed(() =>
  isUserHasPermission('schedule_task_delete'),
);
const isTaskEditOwnAllowed = computed(() =>
  isUserHasPermission('schedule_task_edit_own'),
);
const isTaskDeleteOwnAllowed = computed(() =>
  isUserHasPermission('schedule_task_delete_own'),
);

const actionOptions = computed(() => [
  {
    label: 'Редактировать',
    action: actions.edit,
    icon: 'edit',
    hidden: (data?: IScheduleTask) => {
      if (isTaskEditAllowed.value === true) {
        return false;
      }

      if (isTaskEditOwnAllowed.value === false) {
        return true;
      }

      if (!data) {
        return true;
      }

      const { owners } = data;
      const isOwner = owners?.some(
        ({ id }: { id: number }) => id === userStore.user?.id,
      );

      return Boolean(isOwner) === false;
    },
  },
  {
    label: 'Копировать',
    action: actions.copy,
    icon: 'content_copy',
    hidden: () => isTaskCreateAllowed.value === false,
  },
  {
    label: 'Удалить',
    action: actions.delete,
    icon: 'delete_outline',
    color: 'negative',
    hidden: (data?: IScheduleTask) => {
      if (isTaskDeleteAllowed.value === true) {
        return false;
      }

      if (isTaskDeleteOwnAllowed.value === false) {
        return true;
      }

      if (!data) {
        return true;
      }

      const { owners } = data;
      const isOwner = owners?.some(
        ({ id }: { id: number }) => id === userStore.user?.id,
      );

      return Boolean(isOwner) === false;
    },
  },
]);

const handleOpenEditForm = (payload?: {
  formValues?: IScheduleTask;
  ids?: number[];
}) => {
  massEditIds.value = [];
  editTask.value = null;

  if (!payload) {
    isCreateDialogActive.value = true;

    return;
  }

  const { formValues, ids } = payload;

  if (ids && ids.length) {
    massEditIds.value = ids;

    isCreateDialogActive.value = true;

    return;
  }

  if (!formValues) {
    return;
  }

  editTask.value = { ...formValues };

  isCreateDialogActive.value = true;
};

const getTaskType = (value: string) => {
  const result = SCHEDULE_TASK_TYPES.find((item) => item.value === value);

  if (result) {
    return result.label;
  }

  return value;
};

const getTaskPeriod = (value: string) => {
  const result = SCHEDULE_TASK_PERIODS.find((item) => item.value === value);

  if (result) {
    return result.label;
  }

  return value;
};

const getTaskDataSource = (value: string) => {
  const result = SCHEDULE_TASK_SOURCES.find((item) => item.value === value);

  if (result) {
    return result.label;
  }

  return value;
};

const handleUpdatePagination = ({
  pagination,
}: {
  pagination: IPagination;
}) => {
  emit('update:pagination', pagination);
};

const handleOpenEdit = (row: IScheduleTask) => {
  handleOpenEditForm({ formValues: { ...row } });
};

const handleSubmitSuccess = () => {
  isCreateDialogActive.value = false;

  emit('on-update');
};

const handleCopy = async (row: IScheduleTask) => {
  const result = { ...row };

  result.id = undefined;

  handleOpenEditForm({ formValues: result });
};

const dropSelected = () => {
  selected.value = [];
};

const handleMassEdit = () => {
  const ids = selected.value.map(({ id }) => id);

  handleOpenEditForm({ ids });
};

const handleMassDelete = async () => {
  isLoading.value = true;

  try {
    await massDeleteScheduleTask({
      scheduleId: Number(scheduleId.value),
      investmentProjectId: investmentProjectId.value,
      ids: selected.value.map(({ id }) => id),
    });

    dropSelected();

    emit('on-update');
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  } finally {
    isLoading.value = false;
  }
};

const handleDelete = async (row: IScheduleTask) => {
  const { id } = row;

  isLoading.value = true;

  try {
    await deleteScheduleTask({
      scheduleId: Number(scheduleId.value),
      id: Number(id),
      investmentProjectId: investmentProjectId.value,
    });

    emit('on-update');
  } catch (e) {
    console.log(e);

    notifyError(e, 'Произошла ошибка');
  } finally {
    isLoading.value = false;
  }
};

const handleMenuSelect = (key: MenuAction, row: IScheduleTask): void => {
  const action = actions[key];

  if (!action) {
    return;
  }

  switch (key) {
    case actions.edit:
      handleOpenEdit(row);

      break;

    case actions.copy:
      handleCopy(row);

      break;

    case actions.delete:
      handleDelete(row);

      break;
    default:
      console.warn('Action not found');
  }
};

const init = () => {
  tableData.value = tasksReadOnly.value || [];
};

onMounted(init);

watch(tasksReadOnly, init);
</script>

<style scoped>
.users-list {
  display: flex;
  flex-direction: column;
}
</style>
