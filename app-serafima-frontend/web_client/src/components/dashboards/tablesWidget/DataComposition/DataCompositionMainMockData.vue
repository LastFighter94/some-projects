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
      class="app-custom-mock-table"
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
          v-else-if="props.row.three === 'Принятые решения'"
          :props="props"
          class="bg-green-10 text-white font-weight-bold"
        >
          {{ props.value }}
        </q-td>

        <q-td v-else :props="props">
          <span v-html="props.value" />
          <q-popup-edit
            v-if="isDev"
            v-model="props.row[props.col.name]"
            cover
            buttons
            v-slot="scope"
          >
            <!-- <q-editor v-model="scope.value" min-height="5rem" /> -->
            <q-input
              v-model="scope.value"
              dense
              outlined
              autofocus
              color="accent"
              style="width: 500px"
              type="textarea"
              @keyup.enter="scope.set"
            />
          </q-popup-edit>
        </q-td>
      </template>
    </q-table>
  </DashboardTableWrapper>
</template>

<script setup lang="ts">
import { baseFetch } from 'src/api/coreApi';
import { ref, watch, computed, onMounted } from 'vue';
import { useMainStore } from 'stores/mainStore';
import { getColumn } from 'src/common/tablesHelper';
import { data as dataMock } from './data.js';

const emit = defineEmits(['update:fullscreen']);

async function fetchStorage(name: string): Promise<{
  data: unknown;
}> {
  const fullURL = new URL(
    `https://dev-serafima.dl.irkutskoil.ru/api/v1/storage/${name}`,
  );

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

async function updateStorage(
  name: string,
  body: unknown,
): Promise<{
  data: unknown;
  name: string;
}> {
  const fullURL = new URL(
    `https://dev-serafima.dl.irkutskoil.ru/api/v1/storage/${name}`,
  );
  return await baseFetch(fullURL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

const props = defineProps<{
  content?: unknown;
  fullscreen?: boolean;
  title?: string;
}>();

const isLoading = ref(false);
const error = ref<null | unknown>(null);
const mainStore = useMainStore();

const isDev = computed(
  () => mainStore.isDev || window.location.hostname === mainStore.hostnameDev,
);

const isFullScreen = computed({
  get() {
    return props.fullscreen;
  },
  set(value: boolean) {
    emit('update:fullscreen', value);
  },
});

type MockData = {
  one: string;
  two: string;
  three: string;
  four: string;
  five: string;
  six: string;
  seven: string;
  eight: string;
  nine: string;
  ten: string;
  eleven: string;
  twelve: string;
  thirteen: string;
  fourteen: string;
};

const rows = ref<MockData[]>(dataMock);

const columns = [
  getColumn('one', { label: 'Уровень', classes: 'vertical-middle' }),
  getColumn('two', { label: 'Заказчик', classes: 'vertical-middle' }),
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

function getRowspan(rowIndex: number, field: keyof MockData) {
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

async function fetchData() {
  try {
    isLoading.value = true;
    error.value = null;
    const storageKey = `master-${mainStore.investmentProjectId}`;
    const response = await fetchStorage(storageKey);
    const d = response.data as { data: MockData[] };

    rows.value = d.data;
  } catch (err) {
    rows.value = dataMock;
    console.log(JSON.stringify({ data: dataMock }));
  } finally {
    isLoading.value = false;
  }
}

onMounted(fetchData);

watch(
  () => [
    ...(mainStore.filters.monitoring as string[]),
    mainStore.investmentProjectId,
  ],
  fetchData,
);

watch(
  rows,
  (newRows) => {
    updateStorage(`master-${mainStore.investmentProjectId}`, {
      data: newRows,
    });
  },
  { deep: true },
);
</script>

<style lang="scss">
.app-custom-mock-table {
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

      td {
        vertical-align: top;
        font-size: 12px;
      }
    }

    strong {
      color: $attention;
      font-weight: 500;
    }
  }
}
</style>
