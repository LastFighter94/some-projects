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
      :table-row-class-fn="setRowGroupClass"
      @mouseover="handleMouseOver"
      @mouseleave="handleMouseLeave"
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

      <!-- GROUP for season -->
      <template v-slot:body-cell-season="props">
        <q-td :props="props" :rowspan="getRowspan(props.rowIndex, 'season')">
          {{ props.value }}
        </q-td>
      </template>

      <!-- GROUP for work_amt by season -->
      <template v-slot:body-cell-work_amt="props">
        <q-td
          :props="props"
          :rowspan="getRowspan(props.rowIndex, 'season')"
          style="width: 100px; max-width: 100px"
        >
          <a
            href="#"
            class="text-accent"
            @click.prevent="() => handleClickWorkAmt(props.rowIndex)"
          >
            {{ props.value }}
          </a>
          <q-spinner
            v-if="rowsLoading[props.rowIndex] === true"
            color="accent"
            class="q-ml-sm"
          />
        </q-td>
      </template>

      <template #body-cell-fact_start="props">
        <q-td :props="props">
          <div>{{ props.row.fact_start ?? '&nbsp;' }}</div>
          <div>{{ props.row.fact_end ?? '&nbsp;' }}</div>
        </q-td>
      </template>

      <template #body-cell-plan_start="props">
        <q-td :props="props">
          <div>{{ props.row.plan_start ?? '&nbsp;' }}</div>
          <div>{{ props.row.plan_end ?? '&nbsp;' }}</div>
        </q-td>
      </template>
    </q-table>
  </DashboardTableWrapper>
</template>

<script setup lang="ts">
import { ref, watch, computed, onMounted } from 'vue';
import { useMainStore } from 'stores/mainStore';

import { useNotify } from 'src/composables/useNotify';

import { fetchGRR, fetchConKgisLink } from 'src/api/api';

import { getColumn } from 'src/common/tablesHelper';
import { formatNumber } from 'src/common/formatNumber';

import { GRRItem } from 'src/api/dashboard/models';

import { useDashboardUrl } from 'src/modules/dashboard';

const emit = defineEmits(['update:fullscreen']);

const props = defineProps<{
  content?: unknown;
  fullscreen?: boolean;
  title?: string;
}>();

const { notifyError } = useNotify();

const { isCluster, clusterID } = useDashboardUrl();

const isLoading = ref(true);
const rowsLoading = ref<{ [key: number]: boolean }>({});
const error = ref<null | unknown>(null);
const mainStore = useMainStore();
const data = ref<GRRItem[]>([]);
const hoveredGroup = ref<string | null>(null);

const isFullScreen = computed({
  get() {
    return props.fullscreen;
  },
  set(value: boolean) {
    emit('update:fullscreen', value);
  },
});

type GroupedData = {
  subsoil_area: string;
  season: string;
  work_type: string;
  work_amt: number;
  status: string;
  work_name: string;
  responsible: string | null;
  lag_description: string | null;
  plan_start: string;
  plan_end: string;
  fact_start: string;
  fact_end: string;
  [year: number]: number | null;
};

function groupAndTransformData(rawData: GRRItem[]): GroupedData[] {
  try {
    const groupedMap = new Map<string, GroupedData>();

    rawData.forEach((item) => {
      const key = `${item.season?.name}_${item.work_type?.name}_${item.work_amt}_${item.status?.name}_${item.work_name?.name}_${item.work_description}_${item.plan_start}_${item.fact_start}`;

      if (!groupedMap.has(key)) {
        groupedMap.set(key, {
          subsoil_area: item.subsoil_area ?? '',
          season: item.season?.name ?? '',
          work_type: item.work_type?.name ?? '',
          work_amt: item.work_amt,
          status: item.status?.name ?? '',
          work_name: item.work_name?.name ?? '',
          responsible: item.responsible,
          lag_description: item.lag_description,
          plan_start: item.plan_start,
          plan_end: item.plan_end,
          fact_start: item.fact_start,
          fact_end: item.fact_end,
        });
      }

      const group = groupedMap.get(key) as GroupedData;
      group[item.year] = item.value ?? null;
    });

    return Array.from(groupedMap.values());
  } catch (e) {
    console.error('Ошибка преобразования данных', e);
    error.value = new Error('Ошибка преобразования данных');
    return [];
  }
}

const years = computed(() => {
  const y = new Set<number>(data.value.map((item: GRRItem) => item.year));
  return Array.from(y).sort((a, b) => a - b);
});

const rows = computed(() => groupAndTransformData(data.value));

const columns = computed(() =>
  [
    getColumn('season', { label: 'Сезон', align: 'center' }),
    getColumn('work_type', {
      label: 'Вид работ',
      classes: 'min-width-130',
    }),
    getColumn('work_amt', {
      label: 'Объем работ',
      align: 'center',
      classes: 'col-size-100',
    }),
    getColumn('status', { label: 'Статус', classes: 'col-size-100' }),
    getColumn('work_name', {
      label: 'Наименование работ',
      classes: 'min-width-300',
    }),
    getColumn('responsible', {
      label: 'Ответственные',
      classes: 'min-width-130 word-break',
    }),
    getColumn('plan_start', { label: 'План', classes: 'col-size-100' }),
    getColumn('fact_start', { label: 'Факт', classes: 'col-size-100' }),
    getColumn('lag_description', {
      label: 'Причины смещения',
      classes: 'col-size-300 word-break',
    }),
  ].concat(
    years.value?.map((year) =>
      getColumn(String(year), {
        label: `${year}<br/><span class="th-text">тыс. руб (с НДС)<span>`,
        align: 'right',
        format: (val) => (val !== null ? formatNumber(val, 3, 0) : ''),
        classes: 'col-size-130',
      }),
    ) ?? [],
  ),
);

function getRowspan(rowIndex: number, field: keyof GroupedData) {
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

const handleClickWorkAmt = async (rowIndex: number) => {
  if (rowsLoading.value[rowIndex] === true) {
    return;
  }

  rowsLoading.value = { ...rowsLoading.value, [rowIndex]: true };

  try {
    const currentValue = rows.value[rowIndex];
    const {
      subsoil_area: subsoilArea,
      season,
      work_amt: workAmt,
    } = currentValue;

    const { message, status } = await fetchConKgisLink({
      subsoil_area: String(subsoilArea),
      season: String(season),
      work_amt: String(workAmt),
    });

    if (status === 'ERROR') {
      notifyError(null, message || 'Ошибка');

      return;
    }

    if (!message) {
      notifyError(null, 'Ссылка отсутствует');

      return;
    }

    window.open(message, '_blank');
  } catch (e) {
    console.log(e);

    notifyError(e, 'Ошибка');
  } finally {
    rowsLoading.value = { ...rowsLoading.value, [rowIndex]: false };
  }
};

const handleMouseOver = (event: MouseEvent) => {
  const target = event.target as HTMLElement;
  const rowEl = target?.closest('tr') as HTMLTableRowElement;
  if (rowEl) {
    hoveredGroup.value = rowEl.classList.toString();
  }
};

const handleMouseLeave = () => {
  hoveredGroup.value = null;
};

const setRowGroupClass = (row: GroupedData) => {
  const hoverClassGroup = hoveredGroup.value?.includes(row.season)
    ? 'hover'
    : 'no-hover';
  return `${row.season} ${hoverClassGroup}`;
};

async function fetchData() {
  const monitoring = mainStore.filters.monitoring as string[];
  const query = isCluster.value
    ? {
        cluster_id: String(clusterID.value),
        monitoring_name: monitoring?.[0],
      }
    : {
        investment_project_id: String(mainStore.investmentProjectId),
        monitoring_name: monitoring?.[0],
      };

  try {
    isLoading.value = true;
    error.value = null;

    const response = await fetchGRR(query);

    data.value = response?.data ?? [];
  } catch (errorFetch) {
    error.value = errorFetch;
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

  .q-table {
    tbody {
      td:before {
        background: transparent;
      }

      tr.no-hover {
        background-color: $bg !important;
      }

      tr.hover {
        background-color: #f4f6f9 !important;
      }
    }
  }

  .col-size-100 {
    min-width: 100px !important;
    width: 100px;
    max-width: 100px;
  }

  .col-size-130 {
    min-width: 100px !important;
    width: 130px;
    max-width: 150px;
  }

  .col-size-300 {
    min-width: 30vh !important;
    max-width: 500px !important;
  }

  .min-width-130 {
    min-width: 130px !important;
  }

  .min-width-300 {
    min-width: 300px !important;
    width: 300px;
  }

  .word-break {
    word-break: break-word !important;
  }
}
</style>
