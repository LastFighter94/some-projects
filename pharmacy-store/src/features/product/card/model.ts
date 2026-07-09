import { RouteLocationRaw, RouteLocationNamedRaw } from 'vue-router';
import { THEME } from '@/shared/lib/theme';
import { ProductImageProps } from '@/features/product/card/shared/image/model.ts';
import {
  FileFromServer,
  FileDto,
  LabelDto,
  ProductSearchDto,
  ProductExpirationDateType,
} from '@/entities/product';
import { GtmEventForCart } from '@/features/analytics/gtm';
import { OrderItemType } from '@/entities/checkout';

export enum ProductCardDeliveryType {
  PICKUP = 'product.card.delivery.pickup',
  BY_RECIPE = 'product.card.delivery.byRecipe',
  HOME = 'product.card.delivery.home',
}

export interface ProductCardPosterProps extends ProductImageProps {
  url?: RouteLocationRaw;
  recipe?: LabelDto | null;
  bonus: number;
  link?: RouteLocationRaw;
  isDesktop?: boolean;
  canDelete?: boolean;
  isCheckoutRecommended?: boolean;
}

export interface ProductCardBodyProps {
  url?: RouteLocationRaw;
  title: string;
  chips: LabelDto[];
  isDesktop?: boolean;
  withoutFooter?: boolean;
}

export interface ProductCardFooterProps {
  label: string;
  priceType?: ProductExpirationDateType;
  price: number | undefined;
  discountedPrice: number;
  discountPercent: number;
  isQuickPurchaseAllowed: boolean;
  isDesktop?: boolean;
  hasInStock?: boolean;
  url?: RouteLocationNamedRaw;
  id?: string;
  extId?: string;
  link?: RouteLocationRaw;
  dataForAnalytics?: GtmEventForCart;
  isCheckoutRecommended?: boolean;
  itemType?: OrderItemType;
  aiSummary?: string;
  title?: string;
  pickupStoresCount?: number;
  shipToStoresCount?: number;
  withReceipt?: boolean;
  isGrid?: boolean;
}

export interface ProductCardDefaultProps {
  list: { name: string; value: string }[];
  themeGz?: ProductCardDefaultThemeGzProps;
  theme366?: { availableQuantityInWarehouses: number };
}

export interface ProductCardDefaultThemeGzProps {
  deliveryType: ProductCardDeliveryType;
  priceCheaper?: number;
}

export type ProductCardRowProps = ProductCardPosterProps &
  ProductCardBodyProps &
  Omit<ProductCardFooterProps, 'label'> &
  ProductCardDefaultProps & {
    isQuickPurchaseAllowed: boolean;
    isDesktop?: boolean;
  };
export type ProductCardTileProps = ProductCardPosterProps &
  Omit<ProductCardBodyProps, 'theme366'> &
  Omit<ProductCardFooterProps, 'label'> &
  Pick<ProductCardDefaultProps, 'list'> &
  ProductCardDefaultThemeGzProps & { isQuickPurchaseAllowed: boolean };

export enum ProductCardType {
  ROW = 'row',
  TILE = 'tile',
}

type themeGzProps = {
  [THEME.GZ]?: ProductCardThemeGzProps;
};

export interface ProductCardThemeGzProps {
  deliveryType: ProductCardDeliveryType;
  cheapestPrice?: number;
}

export interface ProductCardProps {
  type: ProductCardType;
  data: ProductCardData;
}

export interface ProductAdditionalProperties {
  bundle: boolean;
  inPickupStore?: boolean;
  shipToStore?: boolean;
  deliveryAvailable: boolean;
  prescription: boolean;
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
  themeProps?: themeGzProps | null;
  isDesktop?: boolean;
  canDelete?: boolean;
  footerSecondary?: boolean;
  unionProduct?: {
    name: string;
    url: string;
  } | null;
  dataForAnalytics?: GtmEventForCart;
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

export interface GetPriceParams {
  price: ProductSearchDto['price'];
  id?: ProductSearchDto['id'];
}
