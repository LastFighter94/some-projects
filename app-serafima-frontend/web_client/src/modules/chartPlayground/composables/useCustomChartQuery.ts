import { useMainStore } from 'src/stores/mainStore';
import { computed } from 'vue';

interface CustomChartQuery {
  monitoring_version: string;
  investment_project_id: string;
  start_date: string;
  end_date: string;
}

export function useCustomChartQuery() {
  const mainStore = useMainStore();
  const query = computed(() => {
    const monitoringList = mainStore.filters.monitoring as string[];
    const id = mainStore.filters.investmentProjectId;
    const period = mainStore.filters.period as {
      start_date: string;
      end_date: string;
    };

    return {
      monitoring_version: monitoringList?.[0],
      investment_project_id: id,
      start_date: period.start_date,
      end_date: period.end_date,
    } as CustomChartQuery;
  });

  return {
    query,
  };
}
