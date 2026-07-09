import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

function isIntegerString(str: string): boolean {
  const num = parseInt(str, 10);
  return !Number.isNaN(num) && String(num) === str;
}

export function useDashboardUrl() {
  const router = useRouter();
  const route = useRoute();

  const isCluster = computed(
    () => route.params?.key?.includes('cluster') ?? false,
  );
  const clusterID = computed(() =>
    (route.params?.key as string).replace('cluster-', ''),
  );
  const isInvestment = computed(() =>
    isIntegerString(route.params?.key as string),
  );

  return {
    router,
    route,
    isCluster,
    isInvestment,
    clusterID,
  };
}
