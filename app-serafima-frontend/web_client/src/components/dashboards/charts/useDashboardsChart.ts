import { computed, ref } from 'vue';
import { useMainStore } from 'src/stores/mainStore';
import { SimpleRecord } from 'src/api/gpun/api';
import { DashboardFilters } from 'src/components/dashboards/models';
import { ChartInfo } from 'src/api/dashboard/models';
import { fetchOilCategory } from 'src/api/dashboard/api';

export const getMonitoringIdByName = async (name: string) => {
  const monitoringDict = await fetchOilCategory('monitoring');

  return monitoringDict.data.find((i) => i.full_name === name)?.id;
};

export function useDashboardsChart() {
  const mainStore = useMainStore();

  const isLoading = ref(false);
  const error = ref<null | Error>(null);
  const info = ref<ChartInfo | null>(null);

  const filters = computed(
    () =>
      ({
        monitoring: mainStore.filters.monitoring ?? [],
        period: mainStore.filters.period ?? {},
        investmentProjectId: mainStore.investmentProjectId,
      }) as DashboardFilters,
  );

  async function fetchData<T>(
    fetchFunc: (params: SimpleRecord) => Promise<T>,
    query: SimpleRecord = {},
    monitoringIndex = 0,
    monitoringId: number | undefined = undefined,
  ): Promise<T | null> {
    const { period, investmentProjectId, monitoring } = filters.value;

    if (!period || investmentProjectId < 0 || monitoring.length < 1) {
      return null;
    }

    isLoading.value = true;

    let response: T | null = null;

    if (monitoringId !== undefined) {
      monitoringId = await getMonitoringIdByName(
        monitoring[monitoringIndex] ?? monitoring[0],
      );
    }

    const params = {
      ...query,
      ...period,
      investment_project_id: investmentProjectId,
      monitoring_version:
        monitoringId || (monitoring[monitoringIndex] ?? monitoring[0]),
      // TODO: нам нужен параметр period? бэк его сейчас не принимает
      // period: period.end_date
    };

    try {
      response = await fetchFunc(params);
    } catch (errorFetch) {
      error.value = errorFetch as Error;
    } finally {
      isLoading.value = false;
    }

    return response;
  }

  return {
    mainStore,
    filters,
    isLoading,
    error,
    fetchData,
    info,
  };
}
