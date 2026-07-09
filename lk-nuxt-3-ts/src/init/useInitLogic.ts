import { navigateTo, useRoute } from 'nuxt/app';
import { useGlobalStore } from '~/entities/stores/globStore/store';
import { useRouterStore } from '~/entities/stores/routeStore/store';

export function useInitLogic() {
  const globalStore = useGlobalStore();
  const routerStore = useRouterStore();
  const route = useRoute();

  return async () => {
    // device из query
    if (route.query.device) {
      globalStore.setCurrentDevice(String(route.query.device));
    }

    console.log('useInitLogic: executed');

    if (
      globalStore.token &&
      globalStore.catalog &&
      !globalStore.hasRedirected
    ) {
      const path = await routerStore.getPagePath();
      globalStore.setHasRedirected(true);
      return navigateTo(path);
    }

    // fallthrough
    return undefined;
  };
}
