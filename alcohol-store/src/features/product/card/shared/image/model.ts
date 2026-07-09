import type { RouteLocationRaw } from 'vue-router';
import type {
  LabelDto,
  FileDto,
  FileFromServer,
  ProductExpirationDateType,
} from '~/entities/product/model';

export enum ProductImageSizes {
  XS = 'XS',
  S = 'S',
  M = 'M',
  L = 'L',
  ORIGINAL = 'ORIGINAL',
}

export interface ProductImageProps {
  poster?: any | null;
  size?: ProductImageSizes;
}

export const ProductImageDefaultProps = {
  size: ProductImageSizes.S,
};

export interface ProductAdditionalProperties {
  bundle: boolean;
}

export interface ProductCardData {
  id: string;
  extId?: string;
  link?: RouteLocationRaw;
  chips: LabelDto[];
  recipeChip?: LabelDto | null;
  deliveryAvailable?: boolean;
  poster?: FileDto | FileFromServer | null;
  title: string;
  description: ProductCardDataDescription[];
  price: ProductCardPrice;
  purchaseProps: {
    bonus: number;
    isQuickPurchaseAllowed: boolean;
  };
  isDesktop?: boolean;
  canDelete?: boolean;
  footerSecondary?: boolean;
  unionProduct?: {
    name: string;
    url: string;
  } | null;
  sortIndex?: number;
  isCheckoutRecommended?: boolean;
  pickupStoresCount?: number;
  shipToStoresCount?: number;
  additionalProperties?: ProductAdditionalProperties;
  aiSummary?: string;
}

export interface ProductCardDataDescription {
  name: string;
  value: string;
  code?: string;
  url?: string;
}

export interface ProductCardPrice {
  type?: ProductExpirationDateType;
  value: number;
  hasInStock?: boolean;
  discount: {
    byNum: number;
    byPercent: number;
  };
}
