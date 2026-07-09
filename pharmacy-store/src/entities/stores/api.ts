import { axios } from '@/app/api';
import {
  ILocalStore,
  IStore,
  StoresResponseData,
  Weekday,
  StoreQuantity,
  FavoriteStoreDetail,
} from './model';
import { useCityStore } from '@/entities/city';
import { serverLog } from '@/shared/lib/server-log.ts';

export const storesApi = {
  getStores,
  getStoreById,
  getStoresQuantity,
  getFavoriteStoreDetail,
  getStoresByOrder,
};

const storesEndpoints = {
  getStores: () =>
    axios.get<StoresResponseData>('/api/v1/dictionary-data/stores'),
  getStoreById: (id: string) =>
    axios.get<IStore>(`/api/v1/dictionary-data/store/${id}`),
  getFavoriteStoreDetail: (id: string, ids: string[]) => {
    const payload = { productIds: ids };

    return axios.post<{ [storeId: string]: FavoriteStoreDetail }>(
      `/api/v2/stock/store/${id}/detail`,
      {
        ...payload,
        emptyStock: true,
      },
    );
  },
  getStoresQuantity: (
    ids: string[],
    flexRegionHeader: string[],
    isBundle: boolean = false,
  ) => {
    const payload = isBundle ? { bundleIds: ids } : { productIds: ids };

    return axios.post<StoreQuantity[]>(
      '/api/v2/stock/region/getStoresQuantity',
      {
        ...payload,
      },
      { headers: { 'Flex-Region': flexRegionHeader.join(';') } },
    );
  },
  getStoresByOrder: () =>
    axios.get<IStore[]>('/api/v1/oms-client/orders/stores-info-by-orders'),
};

async function getStores(): Promise<ILocalStore[]> {
  let res: ILocalStore[] = [];

  try {
    const { data } = await storesEndpoints.getStores();

    const now = new Date();
    const currentTime = now.toTimeString().split(' ')[0];
    const currentDay: Weekday = now
      .toLocaleString('en-US', { weekday: 'long' })
      .toLowerCase() as Weekday;

    res = Array.isArray(data)
      ? data.map(({ storeInfo, workTime, ...rest }) => {
          let scheduleText: string;

          if (storeInfo.is24Hour) {
            scheduleText = 'Круглосуточно';
          } else if (storeInfo.schedule) {
            const storeSchedule = storeInfo.schedule[currentDay];

            if (
              storeSchedule &&
              storeSchedule.workFrom &&
              storeSchedule.workTo
            ) {
              const { workFrom, workTo } = storeSchedule;

              if (currentTime >= workFrom && currentTime < workTo) {
                scheduleText = `Открыта до ${workTo.slice(0, 5)}`;
              } else {
                scheduleText = `${workFrom.slice(0, 5)} - ${workTo.slice(0, 5)}`;
              }
            } else {
              scheduleText = workTime as string;
            }
          } else {
            scheduleText = workTime as string;
          }

          return {
            ...rest,
            ...storeInfo,
            workTime,
            scheduleText,
            brand: storeInfo?.brand,
          } as ILocalStore;
        })
      : [];
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function getStoreById(id: string): Promise<ILocalStore | null> {
  let res: ILocalStore | null = null;

  try {
    const { data } = await storesEndpoints.getStoreById(id);
    res =
      data && typeof data === 'object'
        ? ({
            ...data,
            ...data.storeInfo,
          } as ILocalStore)
        : null;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function getFavoriteStoreDetail(
  storeId: string,
  productIds: string[],
): Promise<FavoriteStoreDetail | null> {
  try {
    const { data } = await storesEndpoints.getFavoriteStoreDetail(
      storeId,
      productIds,
    );

    if (data && data[storeId]) {
      return data[storeId];
    }

    return null;
  } catch (e) {
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return null;
}

async function getStoresQuantity(
  productIds: string[],
  isBundle: boolean,
): Promise<StoreQuantity[]> {
  try {
    const cityStore = useCityStore();

    const activeRegionId = cityStore.activeRegion
      ? cityStore.activeRegion.regionId
      : null;
    const activeCityId = cityStore.activeCity
      ? cityStore.activeCity.cityId
      : null;
    const flexRegionHeader = [
      activeRegionId ? `region=${activeRegionId.toLowerCase()}` : '',
      activeCityId ? `city=${activeCityId.toLowerCase()}` : '',
    ].filter(Boolean);

    const { data } = await storesEndpoints.getStoresQuantity(
      productIds,
      flexRegionHeader,
      isBundle,
    );

    return data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return [];
  }
}

async function getStoresByOrder(): Promise<ILocalStore[]> {
  try {
    let stores: ILocalStore[] = [];
    const { data } = await storesEndpoints.getStoresByOrder();

    if (data.length) {
      stores = data.map((store: IStore) => {
        const { storeInfo, ...rest } = store;
        return { ...rest, ...storeInfo } as ILocalStore;
      });
    }

    return stores;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return [];
  }
}
