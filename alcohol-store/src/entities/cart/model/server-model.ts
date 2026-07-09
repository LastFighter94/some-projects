import type { OrderItemType } from '~/entities/checkout/model/server-model';
import type { ProductExpirationDateType } from '~/entities/product/model';

export interface CartItemDto {
  id: string;
  extId?: string;
  quantity: number;
  type: OrderItemType;
  price: {
    type: ProductExpirationDateType;
    price: number;
    originalPrice: number;
    promoDiscount: number;
  };
}

export interface PreCartDto {
  id: string | null;
  items: CartItemDto[];
  sessionId: string;
  totalPrice: number;
  userId: string | null;
}

export interface CartItemRequest {
  id: string;
  quantity: number;
  type: OrderItemType;
}

export enum CartCouponResult {
  EMPTY = '',
  OK = 'ok',
  FAIL = 'fail',
  UNKNOWN = 'unknown',
  EXPIRED = 'expired',
  INVALID = 'invalid',
}
