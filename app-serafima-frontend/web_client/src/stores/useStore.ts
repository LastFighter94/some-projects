import { useMainStore } from 'src/stores/mainStore';
import { useLoadingStore } from 'src/stores/loadingStore';
import { useUIStore } from 'src/stores/uiStore';
import { useUserStore } from 'src/stores/userStore';
import { useDecisionStore } from 'src/stores/decisionStore';

export const useStore = () => {
  const mainStore = useMainStore();
  const loadingStore = useLoadingStore();
  const uiStore = useUIStore();
  const userStore = useUserStore();
  const decisionStore = useDecisionStore();

  return {
    mainStore,
    loadingStore,
    uiStore,
    userStore,
    decisionStore,
  };
};
