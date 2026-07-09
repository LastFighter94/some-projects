import { defineStore } from 'pinia';
import { HydrationState, HydrationStateValue } from './model.ts';

export const useHydrationObserverStore = defineStore(
  'hydrationObserver',
  () => {
    const state = ref<HydrationState>({});

    function setState(key: string, value: HydrationStateValue) {
      state.value[key] = value;
    }

    function clearState(key: string) {
      delete state.value[key];
    }

    function getState(key: string) {
      return state.value[key];
    }

    function hasState(key: string) {
      const data = state.value[key];

      return !!(
        data &&
        ((Array.isArray(data) && data.length) || isNotEmptyObject(data))
      );
    }

    function isNotEmptyObject<T>(obj: T) {
      return Object.values(obj as {}).some(
        (value) =>
          value != null &&
          !(typeof value === 'string' && !value.trim()) &&
          !(Array.isArray(value) && !value.length) &&
          !(typeof value === 'object' && !Object.keys(value).length),
      );
    }

    return {
      state,
      getState,
      setState,
      clearState,
      hasState,
    };
  },
);
