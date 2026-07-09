import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

export function useRouteTab(pathName: string, defaultTab = '') {
  const route = useRoute();
  const router = useRouter();

  const tabName = computed({
    get() {
      return (route.params.tab as string) || defaultTab;
    },
    set(value) {
      router.push({ name: pathName, params: { tab: value } });
    },
  });

  return { tabName };
}
