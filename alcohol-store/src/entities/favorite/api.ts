import { axios } from '@/app/api';
import { type FavoriteInterfaceApi } from '@/entities/favorite/interface-api';
import type {
  FavoriteShippingGroup,
  GetStoreBestParams,
  IFavoriteItems,
} from '@/entities/favorite/model';
import { serverLog } from '@/shared/lib/server-log';

export const favoriteApi: FavoriteInterfaceApi = {
  saveFavoriteShippingGroup,
  getFavoriteShippingGroup,
  deleteFavoriteShippingGroup,
  getStoreBest,
  getFavoriteItems,
  saveFavoriteItems,
};

const favoriteEndpoints = {
  saveFavoriteShippingGroup: (data: FavoriteShippingGroup) =>
    axios.post<void>('/api/v1/user/me/favorites/shipping-method', data),
  getFavoriteShippingGroup: () =>
    axios.get<FavoriteShippingGroup | null>(
      '/api/v1/user/me/favorites/shipping-method',
      {},
    ),
  deleteFavoriteShippingGroup: () =>
    axios.delete<void>('/api/v1/user/me/favorites/shipping-method'),
  getStoreBest: (params: GetStoreBestParams) =>
    axios.get<string>('/api/v1/delivery/map/region/store/best', { params }),
  getFavoriteItems: () =>
    axios.get<IFavoriteItems>('/api/v1/user/me/favorites'),
  saveFavoriteItems: (items: IFavoriteItems) =>
    axios.put<void>('/api/v1/user/me/favorites', items),
};

async function saveFavoriteShippingGroup(
  data: FavoriteShippingGroup,
): Promise<void> {
  try {
    await favoriteEndpoints.saveFavoriteShippingGroup(data);
  } catch (e) {
    serverLog(e, true);
  }
}

async function getFavoriteShippingGroup(): Promise<FavoriteShippingGroup | null> {
  try {
    const { data } = await favoriteEndpoints.getFavoriteShippingGroup();

    return data;
  } catch (e) {
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}

async function deleteFavoriteShippingGroup(): Promise<void> {
  try {
    await favoriteEndpoints.deleteFavoriteShippingGroup();
  } catch (e) {
    serverLog(e, true);
  }
}

async function getStoreBest(
  latitude: number,
  longitude: number,
): Promise<string | null> {
  try {
    const { data } = await favoriteEndpoints.getStoreBest({
      latitude,
      longitude,
    });

    return data;
  } catch (e) {
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}

async function getFavoriteItems(): Promise<IFavoriteItems> {
  try {
    const { data } = await favoriteEndpoints.getFavoriteItems();

    return data;
  } catch (e) {
    serverLog(e, true);

    return {
      productIds: [],
      bundleIds: [],
    };
  }
}

async function saveFavoriteItems(items: IFavoriteItems) {
  try {
    await favoriteEndpoints.saveFavoriteItems(items);
  } catch (e) {
    serverLog(e, true);
  }
}
