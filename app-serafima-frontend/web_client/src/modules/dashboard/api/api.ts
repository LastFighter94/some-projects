// import { LocalStorage } from 'quasar';
import { ApiError } from 'src/api/coreApi';
import { StorageDashboardSchema } from 'src/modules/dashboard/types';
import {
  fetchStorage,
  createStorage,
  updateStorage,
} from 'src/api/storage/api';

export async function fetchDashboard(
  key: string,
): Promise<StorageDashboardSchema | null> {
  const storageKey = `dashboard-${key}`;

  try {
    const response = await fetchStorage(storageKey);

    return response.data as StorageDashboardSchema;
  } catch (error) {
    return null;
  }

  // return new Promise((resolve) => {
  //   setTimeout(() => {
  //     const value = LocalStorage.getItem(storageKey);
  //     if (value) {
  //       console.warn('Данные получены локально');
  //       resolve(value as StorageDashboardSchema);
  //     } else {
  //       resolve(null);
  //     }
  //   }, 1000);
  // });
}

const create = async (key: string, value: StorageDashboardSchema) => {
  try {
    await createStorage(key, value);
    return true;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
  }
  return false;
};

const update = async (key: string, value: StorageDashboardSchema) => {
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
};

export async function updateDashboard(
  key: string,
  value: StorageDashboardSchema,
) {
  const storageKey = `dashboard-${key}`;
  // LocalStorage.setItem(storageKey, value);
  try {
    let response = await update(storageKey, value);
    if (!response) {
      response = await create(storageKey, value);
    }
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
  }
}
