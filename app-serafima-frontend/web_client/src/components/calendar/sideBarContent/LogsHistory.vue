<template>
  <q-dialog v-model:model-value="isShow" class="history-dialog" persistent>
    <q-card class="history-dialog__card">
      <div class="q-pa-md">
        <q-card-section class="q-py-none">
          <div class="text-h5">Версии документов:</div>
        </q-card-section>
        <q-card-section>
          <q-table
            v-if="props.logsHistory.length > 0 && isLoaded"
            :rows="sortedRows"
            :columns="columns"
            :pagination="{ rowsPerPage: 0 }"
            row-key="key"
            class="app-table"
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
                  <q-td :props="props" @click.stop>
                    <template v-if="col.name === 'download_file_link'">
                      <q-btn
                        dense
                        no-caps
                        flat
                        class="q-px-xs"
                        color="accent"
                        label="Скачать"
                        size="13px"
                        @click="
                          (e: Event) =>
                            openLink(e, camundaUrlStr(props.row ?? ''))
                        "
                      />
                    </template>
                    <template v-else-if="col.name === 'open_cloud_link'">
                      <q-btn
                        dense
                        no-caps
                        flat
                        class="q-px-xs"
                        color="accent"
                        label="Открыть"
                        size="13px"
                        @click="(e: Event) => openLink(e, props.row[col.name])"
                      />
                    </template>
                    <template v-else-if="col.name === 'created_by'">
                      {{ props.row[col.name]?.full_name ?? '' }}
                    </template>
                    <template v-else> {{ props.row[col.name] }} </template>
                  </q-td>
                </template>
              </q-tr>
            </template>
          </q-table>
          <template v-else>
            С этим документов не было никаких действий!
          </template>
        </q-card-section>
      </div>
      <div class="row justify-end q-px-md q-py-sm history-dialog__footer">
        <q-btn v-close-popup label="Закрыть" color="secondary" />
      </div>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { getColumn, getColumnDate } from 'src/common/tablesHelper';
import { CamundaHistoryLog } from 'src/api/calendar/models';
import { useNotify } from 'src/composables/useNotify';
import { SortColumnsStatuses, useSortedRows } from 'src/common/sort';

const { notifyError } = useNotify();

const error = ref<null | unknown>(null);
const isLoaded = ref<boolean>(false);

const columns = [
  getColumn('mask_file_name', {
    label: 'Название документа',
  }),
  getColumnDate(
    'file_creation_date',
    {
      label: 'Дата загрузки',
    },
    'DD.MM.YYYY, hh:mm',
  ),
  getColumn('created_by', {
    label: 'ФИО ответственного',
    field: (row) => row.created_by.full_name ?? '',
    sortable: true,
  }),
  getColumn('open_cloud_link', { label: '' }),
  getColumn('download_file_link', { label: '' }),

  // https://dev-serafima.dl.irkutskoil.ru/api/v1/camunda/download?camunda_local_id=338

  // getColumn('actual_uploaded_file_name', {
  //   label: 'Название документа',
  // }),
  // getColumnDate(
  //   'created_at',
  //   {
  //     label: 'Дата загрузки',
  //   },
  //   'DD.MM.YYYY, hh:mm',
  // ),
  // getColumn('created_by', {
  //   label: 'ФИО ответственного',
  //   field: (row) => row.created_by.full_name ?? '',
  // }),
  // getColumn('download_file_url', { label: '' }),
];

const excludeHeadersArr = ['download_file_link', 'open_cloud_link'];

const emit = defineEmits(['update:model-value']);

const props = defineProps<{
  modelValue: boolean;
  logsHistory: CamundaHistoryLog[];
}>();

const isShow = computed({
  get: () => props.modelValue,
  set: (value: boolean) => emit('update:model-value', value),
});

const rows = computed(() => props.logsHistory);
// для проверки функции, если все значения, которые должны сортироваться - одинаковые
// props.logsHistory.map((i) => {
//   if (
//     i.mask_file_name ===
//     'Рентабельность действующего фонда_2025-02-20_Снимок экрана (1).png'
//   ) {
//     return { ...i, file_creation_date: '19.02.2025' };
//   }
//   return i;
// }),

const camundaUrlStr = (item: CamundaHistoryLog | '') => {
  if (item === '') {
    return '';
  }

  return `${item.download_file_link}&file_name=${item.download_file_name}`;
};

function openLink(e: Event, url: string) {
  e.stopPropagation();
  if (url === '') return;
  try {
    window.open(url, '_blank');
  } catch (err) {
    notifyError(err, 'Ошибка');
    error.value = e;
  }
}

const sortColumnsStatuses = ref<SortColumnsStatuses>({});
const sortKeys = ref<(keyof CamundaHistoryLog)[]>([]);

const sortedRows = useSortedRows(rows as never, sortKeys, sortColumnsStatuses);

columns.forEach((col) => {
  if (col.name === 'file_creation_date') {
    sortColumnsStatuses.value[col.name] = 'down';
    // Добавляем в sortKeys для сортировки по умолчанию
    sortKeys.value.push(col.name as keyof CamundaHistoryLog);
  } else {
    sortColumnsStatuses.value[col.name] = 'default';
  }

  isLoaded.value = true;
});

const toggleSort = (colName: keyof CamundaHistoryLog | 'action') => {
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
.history-dialog__card {
  min-width: 1000px;
}

.history-dialog__footer {
  position: sticky;
  bottom: 0;
  left: 0;
  width: 100%;
  background-color: $bg;
  border-top: 1px solid $stroke;
}

::v-deep(.q-table__sort-icon) {
  display: none;
}
</style>
