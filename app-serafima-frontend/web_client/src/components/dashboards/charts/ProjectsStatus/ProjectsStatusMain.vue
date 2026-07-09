<template>
  <DashboardChartWrapper :isLoading :error>
    <ProjectsStatus
      :labels="labels"
      :chart-data="chartData"
      v-if="chartData.length"
    />
  </DashboardChartWrapper>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { useMainStore } from 'src/stores/mainStore';
import { DashboardFilters } from 'src/components/dashboards/models';
import 'dayjs/locale/ru';
import { getClusterDonutChartInfo } from 'src/api/cluster/api';
import {
  ClusterDonutData,
  clusterIdByInvestProjectId,
  clusterNameByInvestProjectId,
} from 'src/api/cluster/models';

defineProps<{
  investmentProjectId: number;
  content?: unknown;
}>();

const mainStore = useMainStore();
const investProjectId = computed(() => mainStore.investmentProjectId);

const isLoading = ref(false);
const error = ref<null | Error>(null);

const filters = computed(
  () =>
    ({
      monitoring: mainStore.filters.monitoring ?? [],
      period: mainStore.filters.period ?? {},
      investmentProjectId: mainStore.investmentProjectId,
    }) as DashboardFilters,
);

const labels = ref<string[]>([]);
const chartData = ref<number[]>([]);

async function fetchData() {
  isLoading.value = true;

  chartData.value = [];
  labels.value = [];

  if (!filters.value.period) return;
  if (filters.value.investmentProjectId < 0) return;

  let clusterName = '';

  if ([1, 5, 3].includes(investProjectId.value)) {
    clusterName = clusterNameByInvestProjectId[investProjectId.value];
  }

  // пока хардкод - так как нет четкого тз и виденья в этом графике

  // Северный - инвест проект === 1 - Мирнинское - кластер === 3
  // Западный - инвест инвест проект === 5 - Верхнетирского - кластер === 2
  // Центральный - инвест проект === 3 - Ярактинского - кластер === 1

  if (clusterName === '') {
    isLoading.value = false;
    return;
  }

  try {
    // по всем проектам
    const request = await getClusterDonutChartInfo(
      // investProjectId.value,
      'Северный',
    );

    const clusterDataDonut: ClusterDonutData | undefined = request.data.find(
      (i) => i.cluster.id === clusterIdByInvestProjectId[investProjectId.value],
    );

    // deviationPlan: - подсчет количества объектов в кластере в плане
    // deviationGap: - подсчет количества объектов в кластере с отставанием
    // deviationVvl: - подсчет количества объектов в кластере с ВВЛ

    if (clusterDataDonut) {
      const chartDataDuplicate: number[] = [];
      chartDataDuplicate.push(clusterDataDonut.deviation_plan);
      chartDataDuplicate.push(clusterDataDonut.deviation_gap);
      chartDataDuplicate.push(clusterDataDonut.deviation_vvl);
      chartData.value = chartDataDuplicate;
    } else {
      chartData.value = [];
    }

    labels.value = ['в плане', 'с отставанием', 'с ВВЛ'];
  } catch (errorFetch) {
    error.value = errorFetch as Error;
  } finally {
    isLoading.value = false;
  }
}

watch(filters, fetchData, { immediate: true });
watch(investProjectId, fetchData, { immediate: true });
</script>

<style scoped lang="scss">
.chart-container {
  width: 100%;
  height: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
