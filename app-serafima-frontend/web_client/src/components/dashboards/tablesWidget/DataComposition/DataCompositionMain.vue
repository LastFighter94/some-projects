<template>
  <DashboardTableWrapper :isLoading :error>
    <q-table
      dense
      row-key="id"
      separator="cell"
      flat
      bordered
      table-header-class="text-weight-bold text-primary"
      card-class="text-primary text-weight-medium"
      class="app-custom-grr-table"
      hide-pagination
      :rows="rows"
      :columns="columns"
      :pagination="{ rowsPerPage: 0 }"
      :fullscreen="isFullScreen"
    >
      <template v-if="isFullScreen" v-slot:top>
        <div class="q-table__title">{{ title }}</div>

        <q-space />
        <q-btn
          flat
          round
          dense
          :icon="isFullScreen ? 'fullscreen_exit' : 'fullscreen'"
          class="q-ml-md"
          @click="isFullScreen = false"
        />
      </template>

      <template #no-data="{ message }">
        <TableNoData :message="message" />
      </template>

      <template v-slot:header="props">
        <q-tr :props="props">
          <!-- eslint-disable-next-line vue/no-v-text-v-html-on-component -->
          <q-th v-for="col in props.cols" :key="col.name" v-html="col.label" />
        </q-tr>
      </template>

      <template v-slot:body-cell="props">
        <q-td
          v-if="props.col.name === 'one'"
          :props="props"
          :rowspan="getRowspan(props.rowIndex, 'one')"
        >
          {{ props.value }}
        </q-td>

        <q-td
          v-else-if="props.col.name === 'two'"
          :props="props"
          :rowspan="getRowspan(props.rowIndex, 'two')"
        >
          {{ props.value }}
        </q-td>

        <q-td
          v-else
          :props="props"
          :class="props.value.can_edit && 'edited-td'"
        >
          <div class="full-height column justify-between align-center">
            <q-icon
              v-if="props.value.can_edit"
              name="edit"
              color="accent"
              size="17px"
              class="row self-end q-mb-sm q-mt-sm cursor-pointer"
              @click="openEditModal(props.value)"
            >
            </q-icon>
            <p v-html="props.value.name" />

            <div v-if="props.value && props.value.can_edit">
              <p
                v-if="props.value.value"
                class="q-mb-none"
                v-text="'Значение: ' + props.value.value"
              />
              <p v-else class="q-mb-none">Значение: -</p>
              <p
                v-if="!!props.value.link"
                class="q-mb-none"
                v-text="'Ссылка: ' + props.value.link"
              />
              <p v-else class="q-mb-none">Ссылка: -</p>
            </div>
          </div>
        </q-td>
      </template>
    </q-table>
  </DashboardTableWrapper>

  <EditDataModal
    v-if="!error"
    v-model="isOpenEditModal"
    :currentItemToEdit="currentItemToEdit"
    @reload="reload"
  />
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useMainStore } from 'stores/mainStore';

import { getColumn } from 'src/common/tablesHelper';
import { fetchDataComposition } from 'src/api/dashboard/api';
import { DataCompositionItem } from 'src/api/dashboard/models';

const emit = defineEmits(['update:fullscreen']);

const props = defineProps<{
  content?: unknown;
  fullscreen?: boolean;
  title?: string;
}>();

const isLoading = ref(false);
const isOpenEditModal = ref(false);
const error = ref<null | unknown>(null);
const mainStore = useMainStore();

const data = ref<DataCompositionItem[]>([]);

const isFullScreen = computed({
  get() {
    return props.fullscreen;
  },
  set(value: boolean) {
    emit('update:fullscreen', value);
  },
});

type OutputItem = {
  [key: string]: DataCompositionItem | undefined | string;
  one?: DataCompositionItem | string;
  two?: DataCompositionItem | string;
  three?: DataCompositionItem | string;
  four?: DataCompositionItem | string;
  five?: DataCompositionItem | string;
  six?: DataCompositionItem | string;
  seven?: DataCompositionItem | string;
  eight?: DataCompositionItem | string;
  nine?: DataCompositionItem | string;
  ten?: DataCompositionItem | string;
  eleven?: DataCompositionItem | string;
  twelve?: DataCompositionItem | string;
  thirteen?: DataCompositionItem | string;
  fourteen?: DataCompositionItem | string;
};

const rows = ref<OutputItem[]>([]);
const currentItemToEdit = ref<DataCompositionItem>();

const columns = [
  getColumn('one', { label: 'Уровень' }),
  getColumn('two', { label: 'Заказчик' }),
  getColumn('three', { label: 'ГРР', style: 'max-width: 200px;' }),
  getColumn('four', { label: 'Геология и разработка ' }),
  getColumn('five', {
    label: 'Бурение',
    style: 'width: 200px; white-space: pre-wrap; word-break: break-all;',
  }),
  getColumn('six', { label: 'Текущая добыча нефти и ГК' }),
  getColumn('seven', { label: 'Энергетика, автоматизация и связь' }),
  getColumn('eight', { label: 'Трубопроводный транспорт' }),
  getColumn('nine', { label: 'Площадные объекты' }),
  getColumn('ten', { label: 'Развитие' }),
  getColumn('eleven', { label: 'ОРЕХ' }),
  getColumn('twelve', { label: 'Фин модель' }),
  getColumn('thirteen', { label: 'Окружающая среда' }),
  getColumn('fourteen', { label: 'Персонал' }),
];

function openEditModal(item: DataCompositionItem) {
  isOpenEditModal.value = true;
  currentItemToEdit.value = item;
}

function getRowspan(rowIndex: number, field: keyof OutputItem) {
  const currentValue = rows.value[rowIndex][field];
  let rowspan = 1;

  // Считаем, сколько строк ниже имеют такое же значение
  for (let i = rowIndex + 1; i < rows.value.length; i++) {
    if (rows.value[i][field] === currentValue) {
      rowspan++;
    } else {
      break;
    }
  }

  // Если это не первая строка группы, скрываем ячейку (rowspan = 0)
  if (rowIndex > 0 && rows.value[rowIndex - 1][field] === currentValue) {
    return 0; // Скрываем ячейку
  }

  return rowspan;
}

function transformArray(dataItems: DataCompositionItem[]): OutputItem[] {
  const rowKeyMap: { [key: number]: keyof OutputItem } = {
    0: 'three',
    1: 'four',
    2: 'five',
    3: 'six',
    4: 'seven',
    5: 'eight',
    6: 'nine',
    7: 'ten',
    8: 'eleven',
    9: 'twelve',
    10: 'thirteen',
    11: 'fourteen',
  };

  const groupedByColumn: { [column: number]: OutputItem } = dataItems.reduce(
    (acc, item) => {
      if (!acc[item.column]) {
        acc[item.column] = {
          one: 'Кластер',
          two: 'ЕОЛ',
          three: '',
          four: '',
          five: '',
          six: '',
          seven: '',
          eight: '',
          nine: '',
          ten: '',
          eleven: '',
          twelve: '',
          thirteen: '',
          fourteen: '',
        };
      }
      const key = rowKeyMap[item.row];
      if (key && item.name !== null) {
        acc[item.column][key] = item;
      }
      return acc;
    },
    {} as { [column: number]: OutputItem },
  );

  return Object.keys(groupedByColumn)
    .sort((a, b) => Number(a) - Number(b))
    .map((column) => groupedByColumn[Number(column)]);
}

async function fetchData() {
  try {
    isLoading.value = true;
    error.value = null;

    // const monitoring = mainStore.filters.monitoring as string[];

    // const query = {
    //   investment_project_id: String(mainStore.investmentProjectId),
    //   monitoring_name: monitoring?.[0],
    // };

    const response = await fetchDataComposition();

    data.value = response?.data ?? [];

    rows.value = transformArray(data.value);
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    isLoading.value = false;
  }
}

const reload = async () => {
  await fetchData();
  isOpenEditModal.value = false;
};

onMounted(fetchData);

watch(
  () => [
    ...(mainStore.filters.monitoring as string[]),
    mainStore.investmentProjectId,
  ],
  fetchData,
);
</script>

<style lang="scss">
.app-custom-grr-table {
  .th-text {
    font-size: 10px;
    font-weight: normal;
    color: $secondary;
  }

  .q-table td[rowspan='0'] {
    display: none;
  }

  thead tr.q-tr th:first-child {
    padding-left: 8px;
    color: $primary;
  }

  thead th:nth-child(5) {
    min-width: 200px;
  }

  .q-table {
    tbody {
      td:not(:nth-child(1)):not(:nth-child(2)) {
        white-space: pre-wrap;
        word-break: break-all;
        min-width: 200px;
      }

      td:before {
        background: transparent;
      }

      tr.no-hover {
        background-color: $bg !important;
      }

      tr.hover {
        background-color: #f4f6f9 !important;
      }

      .edited-td {
        background: rgba(90, 143, 101, 0.1);
      }
    }
  }
}
</style>
