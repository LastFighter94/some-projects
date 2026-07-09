import type {
  FavoriteShippingGroup,
  IFavoriteItems,
} from '@/entities/favorite/model';

export interface FavoriteInterfaceApi {
  saveFavoriteShippingGroup: (data: FavoriteShippingGroup) => Promise<void>;
  getFavoriteShippingGroup: () => Promise<FavoriteShippingGroup | null>;
  deleteFavoriteShippingGroup: () => Promise<void>;
  getStoreBest: (latitude: number, longitude: number) => Promise<string | null>;
  getFavoriteItems: () => Promise<IFavoriteItems>;
  saveFavoriteItems: (items: IFavoriteItems) => Promise<void>;
}
