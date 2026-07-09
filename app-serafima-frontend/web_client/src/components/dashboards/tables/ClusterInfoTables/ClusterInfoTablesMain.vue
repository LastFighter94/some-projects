<template>
  <div class="overflow-auto" style="width: 100%; height: 400px">
    <ClusterInfoTable :data="projectData" :columns="tableColumns" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useMainStore } from 'stores/mainStore';
import { DashboardFilters } from 'components/dashboards/models';
import { getColumn } from 'src/common/tablesHelper';
import { getClusterFullInfo } from 'src/api/cluster/api';
import {
  clusterNameByInvestProjectId,
  ClusterTableData,
} from 'src/api/cluster/models';

const props = defineProps<{
  tableNumber: 1 | 2 | 3;
  status: string;
  affectIs: boolean;
}>();

const mainStore = useMainStore();

const investProjectId = computed(() => mainStore.investmentProjectId);
const projectData = ref<Array<ClusterTableData>>([]);
const error = ref<null | unknown>(null);
const isLoading = ref<boolean>(false);

const filters = computed(
  () =>
    ({
      monitoring: mainStore.filters.monitoring ?? [],
      period: mainStore.filters.period ?? {},
      investmentProjectId: mainStore.investmentProjectId,
    }) as DashboardFilters,
);

// пока хардкод

// Северный - инвест проект === 1 - Мирнинское - кластер === 3
// Западный - инвест инвест проект === 5 - Верхнетирского - кластер === 2
// Центральный - инвест проект === 3 - Ярактинского - кластер === 1

async function fetchData() {
  try {
    isLoading.value = true;

    let resp;

    if ([1, 5, 3].includes(investProjectId.value)) {
      resp = await getClusterFullInfo(
        clusterNameByInvestProjectId[investProjectId.value],
        // investProjectId.value,
        props.status,
        props.affectIs,
      );
    }

    projectData.value = resp?.data ?? [];
  } catch (errorFetch) {
    error.value = errorFetch;
  } finally {
    isLoading.value = false;
  }
}

watch(filters, fetchData, { immediate: true });
watch(investProjectId, fetchData);

const tableOneColumns = [
  getColumn('mvz_name', { label: 'Наименование объекта' }),
  getColumn('smr_start_plan', { label: 'Начало СМР План' }),
  getColumn('smr_start_fact', { label: 'Начало СМР Факт\\прогноз' }),
  getColumn('ko_transition_plan', { label: 'Переход на КО План' }),
  getColumn('ko_transition_fact', { label: 'Переход на КО с учетом сдвига' }),
];

const tableTwoColumns = [
  getColumn('mvz_name', { label: 'Наименование объекта' }),
  getColumn('mvz_cd', { label: 'МВЗ' }),
  getColumn('smr_start_plan', { label: 'Начало СМР План' }),
  getColumn('smr_start_fact', { label: 'Начало СМР Факт\\прогноз' }),
  getColumn('ko_transition_plan', { label: 'Переход на КО План' }),
  getColumn('ko_transition_fact', { label: 'Переход на КО с учетом сдвига' }),
  getColumn('issue_txt', { label: 'Проблемные вопросы' }),
];

const tableThreeColumns = [
  getColumn('subsoil_area', { label: 'Месторождение' }),
  getColumn('mvz_name', { label: 'Наименование объекта' }),
  getColumn('mvz_cd', { label: 'МВЗ' }),
  getColumn('ko_transition_plan', { label: 'Переход на КО План' }),
  getColumn('ko_transition_fact', { label: 'Переход на КО с учетом сдвига' }),
  getColumn('consequences_txt', { label: 'Потери' }),
  getColumn('acts', { label: 'Компенсирующие мероприятия БГИ' }),
];

let tableColumns = tableOneColumns;

if (props.tableNumber === 1) tableColumns = tableOneColumns;
if (props.tableNumber === 2) tableColumns = tableTwoColumns;
if (props.tableNumber === 3) tableColumns = tableThreeColumns;
</script>

<style scoped lang="scss"></style>
