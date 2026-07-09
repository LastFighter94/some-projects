import { defineStore } from 'pinia';
import {
  fetchStorage,
  createStorage,
  updateStorage,
} from 'src/api/storage/api';
// import { LocalStorage } from 'quasar';
import { DashboardSchema } from 'src/modules/dashboard/types/oldDashboardModels';
import { ApiError } from 'src/api/coreApi';

interface IState {
  dashboard: DashboardSchema | null;
}

// const loading: Array<string> = [];

export const useStorageStore = defineStore('storage', {
  state: (): IState => ({
    dashboard: null,
  }),

  getters: {
    getDashboard: (state) => state.dashboard,
  },

  actions: {
    async create(key: string, value: unknown) {
      try {
        await createStorage(key, value);
        return true;
      } catch (error) {
        if (error instanceof Error) {
          throw error;
        }
      }
      return false;
    },

    async update(key: string, value: unknown) {
      try {
        await updateStorage(key, value);
        return true;
      } catch (error) {
        if (error instanceof ApiError) {
          if (error.code === 404) {
            return false;
          }
        }
        if (error instanceof Error) {
          throw error;
        }
      }
      return false;
    },

    async save(key: string, value: unknown) {
      let response;
      try {
        // LocalStorage.setItem(key, value);
        response = await this.update(key, value);
      } catch (error) {
        if (error instanceof Error) {
          throw error;
        }
      }

      if (!response) {
        try {
          // LocalStorage.setItem(key, value);
          response = await this.create(key, value);
        } catch (error) {
          if (error instanceof Error) {
            throw error;
          }
        }
      }

      return response;
    },

    async load<T>(key: string): Promise<T | null> {
      try {
        // const value = LocalStorage.getItem(key);
        // if (value) {
        //   console.warn('Данные получены локально');
        //   return value as T;
        // }

        const response = await fetchStorage(key);

        if (key === 'dashboard') {
          this.dashboard = response.data as DashboardSchema;
          return this.getDashboard as T;
        }

        return response.data as T;
      } catch (error) {
        if (error instanceof Error) {
          throw error;
        }
      }
      return null;
    },
  },
});
