import { useDashboardStore } from 'src/modules/dashboard/store/dashboardStore';
import { computed, watch } from 'vue';

type FetchDataFn = () => Promise<void>;

export default function useRefreshNews(fetchData: FetchDataFn) {
  const dashboardStore = useDashboardStore();

  const refreshNews = computed(() => dashboardStore.refreshNews);

  watch(refreshNews, async (val) => {
    if (val > 0 && fetchData) {
      await fetchData();
    }
  });

  return {
    refreshNews,
  };
}
