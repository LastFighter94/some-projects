<template>
  <!-- REUSED FILTERS -->
  <TeleportTarget to="#header-actions" v-if="isCurrentTab">
    <div class="flex row no-wrap justify-end">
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
      </div>
    </div>
  </TeleportTarget>
  <q-table
    :rows="sortedRows"
    :columns
    :pagination
    :loading
    row-key="id"
    class="app-table q-my-md user-camunda-table"
    separator="cell"
    flat
    bordered
    @update:pagination="() => {}"
    @request="handleUpdatePagination"
  >
    <template #body="props">
      <q-tr :props="props">
        <template v-for="col in props.cols" :key="col.name">
          <q-td :props="props" @click.stop>
            <template v-if="col.name === 'action'">
              <template
                v-if="
                  [null, 'uploaded_document'].includes(props.row.data_source)
                "
              >
                <q-btn
                  v-if="!props.row.is_uploaded"
                  dense
                  no-caps
                  flat
                  class="q-px-xs"
                  color="accent"
                  label="Загрузить файлы"
                  size="13px"
                  @click="openFileSideBar(props.row, 'load file')"
                />
                <q-btn
                  v-if="props.row.is_uploaded"
                  dense
                  no-caps
                  flat
                  class="q-px-xs"
                  color="accent"
                  :label="
                    props.row.actual_uploaded_file_names_list &&
                    props.row.actual_uploaded_file_names_list.length > 1
                      ? 'Скачать документы'
                      : 'Скачать документ'
                  "
                  target="_blank"
                  size="13px"
                  @click="openFileSideBar(props.row, 'download file')"
                />
              </template>

              <template v-if="props.row?.data_source === 'source_link'">
                <q-btn
                  v-if="!props.row.is_uploaded"
                  dense
                  no-caps
                  flat
                  class="q-px-xs"
                  color="accent"
                  label="Подгрузить ссылку"
                  size="13px"
                  @click="openFileSideBar(props.row, 'load link')"
                />
                <q-btn
                  v-if="props.row.is_uploaded"
                  dense
                  no-caps
                  flat
                  class="q-px-xs"
                  color="accent"
                  :label="
                    props.row.source_links && props.row.source_links.length > 1
                      ? 'Посмотреть ссылки'
                      : 'Посмотреть ссылку'
                  "
                  target="_blank"
                  size="13px"
                  @click="openFileSideBar(props.row, 'watch link')"
                />
              </template>
            </template>
            <template v-else-if="col.name === 'is_uploaded'">
              <q-icon v-if="props.row[col.name]" name="done" color="accent" />
            </template>
            <template v-else-if="col.name === 'camunda_docs'">
              <template v-if="props.row[col.name]?.length > 0">
                <div v-for="item in props.row[col.name]" :key="item.id">
                  {{ item.actual_uploaded_file_name }}
                </div>
              </template>
            </template>
            <template v-else-if="col.name === 'completion_date'">
              {{ props.row[col.name] || '-' }}
            </template>
            <template v-else-if="col.name === 'responsibles_full_info'">
              <template v-if="props.row[col.name]?.length">
                <div v-for="item in props.row[col.name]" :key="item.id">
                  {{ item.fio }}
                </div>
              </template>
            </template>
            <template v-else> {{ props.row[col.name] }} </template>
          </q-td>
        </template>
      </q-tr>
    </template>

    <template #no-data="{ message }">
      <TableNoData :message="message" />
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
import { getColumn, getColumnDate } from 'src/common/tablesHelper';
import { CamundaAssignment } from 'src/api/camunda/models';
import dayjs from 'dayjs';
import { SidebarCamundaActions } from 'src/modules/userTaskHub/types';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { makeFilters } from 'components/common/filter/filterFunctions';
import { initializeFilters } from 'components/common/filter/initFilters';
import { initializeFiltersData } from 'components/common/filter/filtersUserCamunda/filtersData';
import { SortColumnsStatuses, useSortedRows } from 'src/common/sort';
import { useRouteTab } from 'src/modules/userTaskHub/helpers/useRouteTab';

import { IPagination } from 'src/composables/usePagination';

dayjs.extend(customParseFormat);

const props = defineProps<{
  dataRawCamunda: CamundaAssignment[];
  pagination: IPagination;
  loading: boolean;
}>();

const emit = defineEmits(['openFileSideBar', 'update:pagination']);

const handleUpdatePagination = ({
  pagination,
}: {
  pagination: IPagination;
}) => {
  emit('update:pagination', pagination);
};

const openFileSideBar = (
  row: CamundaAssignment,
  action: SidebarCamundaActions,
) => {
  emit('openFileSideBar', row, action);
};

const { tabName } = useRouteTab('user', 'deviation');
const isCurrentTab = computed(() => tabName.value === 'camunda');

// REUSED FILTERS - START - наполняем данными - для каждых фильтров данные свои
const filtersInfoArr = initializeFiltersData(props.dataRawCamunda);

// здесь для каждых фильтров логика одинаковая - переменные для функционала компонента
const {
  filters,
  isOpenFiltersBar,
  resetFiltersWatcherNum,
  resetFilters,
  filtersCount,
} = initializeFilters(filtersInfoArr);

const camundaRows = computed(() =>
  // здесь для каждых фильтров логика одинаковая - накидываем фильтра
  makeFilters(props.dataRawCamunda as never, filtersInfoArr, filters.value),
);
// REUSED FILTERS - END

const littleWidth = 100;
const mediumWidth = 180;
const bigWidth = 300;

const toPixels = (value: number): string => `${value}px`;

const generateWidth = (value: number) =>
  `width: ${toPixels(value)}; min-width: ${toPixels(value)}; max-width: ${toPixels(value)};`;

const columns = [
  getColumn('is_uploaded', {
    label: 'Статус загрузки',
    style: generateWidth(littleWidth),
    sortable: true,
  }),
  getColumn('file_name', {
    label: 'Название документа',
    sortable: true,
  }),
  getColumn('camunda_docs', {
    label: 'Имя загруженных файлов',
    style: generateWidth(bigWidth),
    sortable: true,
  }),
  getColumnDate('file_creation_date', {
    label: 'Дата загрузки',
    style: generateWidth(littleWidth),
    sortable: true,
  }),
  getColumn('completion_date', {
    label: 'Плановая дата',
    style: generateWidth(littleWidth),
    sortable: true,
  }),
  getColumn('responsibles_full_info', {
    label: 'ФИО ответственного лица',
    style: `${generateWidth(bigWidth)} word-break: unset;`,
    sortable: true,
  }),
  getColumn('action', {
    label: 'Загрузка отчета',
    style: generateWidth(mediumWidth),
  }),
];

const sortColumnsStatuses = ref<SortColumnsStatuses>({});
const sortKeys = ref<(keyof CamundaAssignment)[]>([]);

columns.forEach((col) => {
  if (col.name === 'completion_date') {
    if (!props.dataRawCamunda.length) {
      // если у пользователя нет поручений - сортировку по default делаем - чтобы
      // лишние стрелочки не загорались
      sortColumnsStatuses.value[col.name] = 'default';
    } else {
      sortColumnsStatuses.value[col.name] = 'down';
      // Добавляем в sortKeys для сортировки по умолчанию
      sortKeys.value.push(col.name as keyof CamundaAssignment);
    }
  } else {
    sortColumnsStatuses.value[col.name] = 'default';
  }
});

const sortedRows = useSortedRows(
  camundaRows as never,
  sortKeys,
  sortColumnsStatuses,
);
</script>

<style scoped lang="scss">
.bg-tertiary-2 {
  background-color: rgba($tertiary, 0.2);
}

.user-camunda-table {
  width: 100%;
  max-height: 100%;
  margin: 0;

  thead tr th {
    top: 0;
    position: sticky;
    z-index: 1;
    background-color: $bg;
    height: 40px;
  }
}

.q-table--no-wrap td {
  white-space: normal;
}
</style>
