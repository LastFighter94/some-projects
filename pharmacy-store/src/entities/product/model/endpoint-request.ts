import { ProductExpirationDateType, ProductLinkType } from './constants';
import { OrderItemType, ShippingGroupType } from '@/entities/checkout';

export interface RequestForProductAnalogues {
  page: string | number;
  size: string | number;
  filters: {
    productUnion: string;
    linkType: ProductLinkType;
    linkTypes: ProductLinkType[];
  };
  includeOutOfStock: boolean;
}

export interface ProductAnalogRequest {
  productId: string;
  code: string;
  value?: string;
}

export interface BundleSearchByProductIdsRequest {
  ids: string[];
  shippingMethod?: ShippingGroupType;
  storeId?: string;
}

export interface BuyOneClickRequest {
  id: string;
  type: OrderItemType;
  priceType: ProductExpirationDateType;
  quantity: number;
  storeId: string;
}
