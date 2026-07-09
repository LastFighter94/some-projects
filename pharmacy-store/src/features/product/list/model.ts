export interface ProductListMapEvent {
  (e: 'open-map', type: ProductListMapEventType): void;
}
export type ProductListMapEventType = 'shop' | 'warehouse';
