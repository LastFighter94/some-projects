import { OrderItemType } from '@/entities/checkout';
import { ProductExpirationDateType } from '@/entities/product';

export enum ProductBuyOneClickEventNames {
  SHOW = 'update:show',
  BUY = 'buy',
}

export interface ProductBuyOneClickPurchaseEvent {
  quantity: number;
  productId: string;
  priceType?: ProductExpirationDateType;
  type: OrderItemType;
}

export interface ProductBuyOneClickEvents {
  (e: 'update:show', value: boolean): void;
  (e: 'buy', data: ProductBuyOneClickPurchaseEvent): void;
}
