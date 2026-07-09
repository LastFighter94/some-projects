import { OrderItemType } from '@/entities/checkout';
import { ProductExpirationDateType } from '@/entities/product';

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

export interface CartItemRequest {
  id: string;
  quantity: number;
  type: OrderItemType;
}

export interface CartItemReplaceRequest {
  productId: string;
  bundleId: string;
  quantity: number;
}

export interface PreCartDto {
  id: string | null;
  items: CartItemDto[];
  sessionId: string;
  totalPrice: number;
  userId: string | null;
}
