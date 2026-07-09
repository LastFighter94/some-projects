<template>
  <q-table
    :rows="sortedRows"
    :columns="columns"
    :pagination="{ rowsPerPage: 10 }"
    row-key="id"
    class="app-table q-my-md"
    separator="cell"
    flat
    bordered
  >
    <template #header="props">
      <q-tr :props="props">
        <q-th
          v-for="col in props.cols"
          :key="col.name"
          :props="props"
          @click="toggleSort(col.name)"
        >
          <sortHeaders
            :sort-columns-statuses="sortColumnsStatuses"
            :col="col"
            :excludeHeadersArr="excludeHeadersArr"
          />
        </q-th>
      </q-tr>
    </template>

    <template #body="props">
      <q-tr :props="props">
        <template v-for="col in props.cols" :key="col.name">
          <q-td :props="props">
            <template v-if="col.name === 'stop_assignment'">
              <q-btn
                no-caps
                flat
                target="_blank"
                label="Просмотр"
                class="q-px-sm"
                color="accent"
                size="13px"
                @click="emit('select', props.row)"
              />
            </template>
            <template v-else-if="col.name === 'is_urgent'">
              <q-icon
                v-if="props.row.is_urgent"
                name="check"
                color="positive"
                size="18px"
              />
            </template>
            <template v-else-if="col.name === 'responsibles'">
              {{
                props.row[col.name]?.length
                  ? props.row[col.name].join(', ')
                  : '-'
              }}
            </template>
            <template v-else> {{ props.row[col.name] }} </template>
          </q-td>
        </template>
      </q-tr>
    </template>
  </q-table>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { getColumn } from 'src/common/tablesHelper';
import { UserAssignment } from 'src/api/user/models';
import { SortColumnsStatuses, useSortedRows } from 'src/common/sort';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { formatDateString } from 'src/common/formatDate';

dayjs.extend(customParseFormat);

const props = defineProps<{
  dataRaw: UserAssignment[];
}>();

const rows = computed(() =>
  props.dataRaw.map((item) => ({
    ...item,
    stop_assignment: '',
    control_date_formatted: formatDateString(item.control_date),
  })),
);

const emit = defineEmits(['select']);

const excludeHeadersArr = [
  'stop_assignment',
  'responsibles',
  'title',
  'content',
  'is_urgent',
];

const columns = [
  getColumn('status', { label: 'Статус' }),
  getColumn('responsibles', { label: 'Автор' }),
  getColumn('title', { label: 'Тема поручения' }),
  getColumn('content', { label: 'описание поручения' }),
  getColumn('control_date_formatted', { label: 'Контрольный срок' }),
  getColumn('is_urgent', { label: 'Срочное', align: 'center' }),
  getColumn('stop_assignment', {
    label: '',
    align: 'center',
    classes: 'td-button',
  }),
];

const sortColumnsStatuses = ref<SortColumnsStatuses>({});
const sortKeys = ref<(keyof UserAssignment)[]>([]);

const sortedRows = useSortedRows(rows as never, sortKeys, sortColumnsStatuses);

columns.forEach((col) => {
  if (col.name === 'control_date') {
    if (!props.dataRaw.length) {
      // если у пользователя нет поручений - сортировку по default делаем - чтобы
      // лишние стрелочки не загорались
      sortColumnsStatuses.value[col.name] = 'default';
    } else {
      sortColumnsStatuses.value[col.name] = 'up';
      // Добавляем в sortKeys для сортировки по умолчанию
      sortKeys.value.push(col.name as keyof UserAssignment);
    }
  } else {
    sortColumnsStatuses.value[col.name] = 'default';
  }
});

const toggleSort = (colName: keyof UserAssignment | 'action') => {
  if (excludeHeadersArr.includes(colName)) return;
  if (colName === 'action') return;
  if (sortColumnsStatuses.value[colName] === 'default') {
    sortColumnsStatuses.value[colName] = 'up';
    sortKeys.value.push(colName);
  } else if (sortColumnsStatuses.value[colName] === 'up') {
    sortColumnsStatuses.value[colName] = 'down';
  } else {
    sortColumnsStatuses.value[colName] = 'default';
    sortKeys.value = sortKeys.value.filter((key) => key !== colName);
  }
};
</script>

<style scoped lang="scss">
.bg-tertiary-2 {
  background-color: rgba($tertiary, 0.2);
}

::v-deep(.q-table__sort-icon) {
  display: none;
}

.td-button {
  padding: 0 2px;
}
</style>
