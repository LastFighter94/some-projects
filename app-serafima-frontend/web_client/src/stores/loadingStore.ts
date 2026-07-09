import { defineStore } from 'pinia';

const loadingKeys = [
  'users',
  'investment',
  'monitoring',
  'page',
  'user',
  'permissions',
  'roles',
  'dicts',
] as const;
type LoadingKeys = (typeof loadingKeys)[number];

interface IState {
  loading: Array<LoadingKeys>;
}

export const useLoadingStore = defineStore('loading', {
  state: (): IState => ({
    loading: [],
  }),
  getters: {
    isLoading: (state) => state.loading.length > 0,
    getLoadingStatus: (state) => state.loading,
  },
  actions: {
    check(key: LoadingKeys) {
      return this.loading.includes(key);
    },

    stopLoading(key: LoadingKeys = 'page') {
      this.loading = this.loading.filter((item) => item !== key);
    },

    clear() {
      this.loading = [];
    },

    startLoading(key: LoadingKeys = 'page') {
      if (!this.loading.includes(key)) {
        this.loading.push(key);
      }
    },
  },
});
