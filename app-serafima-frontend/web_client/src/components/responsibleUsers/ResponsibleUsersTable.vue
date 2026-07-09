<template>
  <div class="q-gutter-md row items-center justify-between">
    <UserInput
      v-model="searchValue"
      :placeholder="'Найти'"
      search-input
      with-icon
      :style="'background-color: #f1f3f6; color: #6C869E;'"
    />

    <div style="display: flex; align-items: center; gap: 10px">
      <RefreshfiltersBtn
        v-if="filtersCount !== 0"
        @click="resetFilters"
        with-icon
      />

      <span
        class="filter-btn row items-center justify-between"
        @click="isOpenFiltersBar = true"
      >
        <SvgPageInfo />
        Все фильтры
        <span
          v-if="filtersCount > 0"
          class="filters-count row items-center justify-center"
          >{{ filtersCount }}</span
        >
      </span>
      <div>
        <slot name="actions"></slot>
      </div>
    </div>
  </div>

  <q-table
    :rows="filteredRows"
    :columns="columns"
    :loading="loading"
    row-key="id"
    class="responsible-users-table q-my-md"
    separator="cell"
    :hide-pagination="filteredRows.length < 5"
    flat
    bordered
    @row-click="onRowClick"
    :rows-per-page-options="[15, 30, 50, 100]"
  >
    <template #body="props">
      <q-tr :props="props">
        <template v-for="col in props.cols" :key="col.name">
          <q-td :props="props" @click.stop>
            <template v-if="col.name === 'action'">
              <MoreMenu
                :items="actionOptions"
                :payload="props.row"
                @select="onMenuSelect"
              />
            </template>
            <template v-else>
              <div v-if="['positions', 'roles'].includes(col.name)">
                {{ props.row[col.name]?.map((i: TName) => i.name)?.join(', ') }}
              </div>
              <div v-if="col.name === 'investment_projects'">
                <q-btn
                  flat
                  dense
                  no-caps
                  icon="format_list_bulleted"
                  color="secondary"
                  label="Инвестпроекты"
                  size="12px"
                  @click="emit('openRolesTable', props.row)"
                />
              </div>
              <div v-if="col.name === 'first_name'">
                {{ props.row['last_name'] }}
                {{ props.row[col.name] }}
                {{ props.row['patronymic'] }}
              </div>
              <div v-if="col.name === 'email'">{{ props.row[col.name] }}</div>
            </template>
          </q-td>
        </template>
      </q-tr>
    </template>
  </q-table>

  <FiltersLogic
    :is-modal-open="isOpenFiltersBar"
    :filters-info-arr="filtersInfoArr"
    :filtersState="filters"
    :resetFiltersWatcherNum="resetFiltersWatcherNum"
    @changeFilters="filters = $event"
    @close="isOpenFiltersBar = false"
    @changeFiltersCount="filtersCount = $event"
  />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { getColumn, getColumnAction } from 'src/common/tablesHelper';
import { ResponsibleUser } from 'src/api/responsibleUsers/models';
// import { UserRole } from 'src/api/roles/models';
import { initializeFiltersData } from 'components/common/filter/filtersResponsibleUsers/filtersData';
import { initializeFilters } from 'components/common/filter/initFilters';
import { useMainStore } from 'stores/mainStore';
import { makeFilters } from 'components/common/filter/filterFunctions';
import { actions } from './models';

type TName = { name: string };

const emit = defineEmits(['select', 'activate', 'openRolesTable']);

const props = defineProps<{
  dataRawResponsibleUsers: ResponsibleUser[];
  loading: boolean;
}>();

const dataResponsibleUsers = ref<ResponsibleUser[]>([]);
dataResponsibleUsers.value = [...props.dataRawResponsibleUsers];

const searchValue = ref('');

const mainStore = useMainStore();
await mainStore.loadInvestmentList();
await mainStore.loadRolesList();

const filtersInfoArr = initializeFiltersData(dataResponsibleUsers.value);

const {
  filters,
  isOpenFiltersBar,
  resetFiltersWatcherNum,
  resetFilters,
  filtersCount,
} = initializeFilters(filtersInfoArr);

const columns = [
  getColumnAction('action'),
  // getColumn('login', { label: 'Логин' }),
  // getColumn('work_email', { label: 'Рабочий email' }),
  getColumn('first_name', { label: 'ФИО' }),
  getColumn('email', { label: 'Email' }),
  getColumn('positions', { label: 'Должность' }),
  getColumn('investment_projects', { label: 'Инвестиционные проекты' }),
  getColumn('roles', { label: 'Роли' }),
];

const actionOptions = [
  {
    label: 'Посмотреть историю',
    action: actions.showUserHistory,
    icon: 'work_history',
  },
  // {
  //   label: 'Редактировать',
  //   action: actions.edit,
  //   icon: 'edit',
  // },
  {
    label: 'Редактировать пользователя',
    action: actions.editUser,
    icon: 'person',
  },
  {
    label: 'Открыть',
    action: actions.open,
    icon: 'launch',
  },
  {
    label: 'Удалить',
    action: actions.delete,
    icon: 'delete_outline',
    color: 'negative',
  },
];

function onRowClick(evt: Event, row: ResponsibleUser): void {
  emit('select', row, 'open');
}

function onMenuSelect(action: string, row: ResponsibleUser): void {
  emit('select', row, action);
}

function filterUsersBySearchValue(item: {
  login: string;
  work_email: string;
  last_name: string;
  first_name: string;
  patronymic: string;
}) {
  return (
    item.login.toLowerCase().includes(searchValue.value.toLowerCase()) ||
    item.work_email.toLowerCase().includes(searchValue.value.toLowerCase()) ||
    item.last_name.toLowerCase().includes(searchValue.value.toLowerCase()) ||
    item.first_name.toLowerCase().includes(searchValue.value.toLowerCase()) ||
    item.patronymic.toLowerCase().includes(searchValue.value.toLowerCase())
  );
}

const filteredRows = computed(() =>
  makeFilters(
    props.dataRawResponsibleUsers as never,
    filtersInfoArr,
    filters.value,
  )?.filter((i) => filterUsersBySearchValue(i as never)),
);
</script>

<style scoped lang="scss">
.responsible-users-table {
  tbody tr:nth-child(odd) {
    background-color: $ternary;
  }
  thead tr th {
    font-size: 13px;
    font-weight: 600;
    color: $primary;
  }
}
</style>
