import { type ILocalStore } from '~/entities/stores/model';
import { type IStoreData } from '~/pages/product-id/components/list/model';

export function mapLocalStoreToStoreData(store: ILocalStore): IStoreData {
  return {
    id: store.id,
    name: store.name,
    address: store.address,
    latitude: store.latitude,
    longitude: store.longitude,
    stock: { customer: 0 },
    subway: store.metros?.[0]
      ? {
          code: store.metros[0].metroId,
          color: store.metros[0].color,
          name: store.metros[0].name,
        }
      : {
          code: 0,
          color: '#000000',
          name: 'Unknown',
        },
    brand: store.brand
      ? {
          id: store.brand.id,
          name: store.brand.markerColor,
        }
      : {
          id: 0,
          name: 'Unknown',
        },
  };
}

export function mapLocalStoresToStoreData(
  stores: ILocalStore[] | null | undefined,
): IStoreData[] | undefined {
  if (!stores || !stores.length) return undefined;

  return stores.map(mapLocalStoreToStoreData);
}
