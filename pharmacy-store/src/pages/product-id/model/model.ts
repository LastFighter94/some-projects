import { RouteLocationRaw } from 'vue-router';
import {
  FileDto,
  ProductAttributeId,
  ProductExpirationDateType,
  ProductIdPageAttributeItem,
  ProductPriceDto,
} from '@/entities/product';

export interface Stocks {
  storesQty: number;
  type: string;
}

export interface ProductPageSectionWithLink {
  title: string;
  linkText?: string;
  link?: RouteLocationRaw | null;
}

export interface ProductIdPageBlock<T> {
  position: number;
  data: T;
}

export interface ShortProductCard {
  id: string;
  title: string;
  poster: FileDto | null;
  attributes: {
    [key in ProductAttributeId]?: ProductIdPageAttributeItem;
  };
  price: ProductPriceDto | null;
  minPrice: string;
}

export interface ProductOffer {
  price: number;
  type: ProductExpirationDateType;
  shelfLife: string;
  storesQty?: number;
  priceNoDiscount?: number;
}
