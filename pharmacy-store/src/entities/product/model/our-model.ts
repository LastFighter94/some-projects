import { RouteLocationRaw } from 'vue-router';
import { ProductCardData } from '@/features/product/card';
import {
  ProductActiveIngredientLink,
  FileDto,
  FileFromServer,
  LabelDto,
  UsefulInfoForProduct,
  ProductAttributeId,
  ProductExpirationDateType,
  BreadcrumbFromServer,
  ResponseGetProductAnalogues,
} from '@/entities/product';
import { ProductPriceDto } from './price.ts';
import { ProductIdPageAttribute } from './our-model-attribute';
import { PriceTypes, Stocks } from '@/pages/product-id/model';
import {
  OrderItemType,
  PharmacyStock,
  ServerCheckoutPharmacyInfo,
} from '@/entities/checkout';
import { ISchedule } from '@/entities/stores/model/server-model.ts';
import { AbstractApiBody } from '@/app/api';

export interface AnaloguesPageData {
  title: string;
  breadcrumbs: BreadcrumbFromServer[];
  analogues: ProductCardData[];
  minPrice: number;
  certificates: FileFromServer[];
  links: ProductCardData[];
}

export interface BundleProductsDto {
  count: number;
  product: ProductIdPageData;
}

export interface GetByIdFullDataResponse {
  data: ProductIdPageData | null;
  sourceData: any;
  errorMessage: string | null;
}

export interface ProductIdPageData {
  id: string;
  title: string;
  shortTitle: string;
  recipeChip?: LabelDto | null;
  chips: LabelDto[];
  breadcrumbs: BreadcrumbFromServer[];
  ospBreadcrumb: BreadcrumbFromServer | null;
  gallery: FileDto[];
  certificates: FileDto[];
  productOptions: ProductIdOptions[];
  ospUrl: string;
  attributes: ProductIdPageAttribute;
  description: string;
  allowedPrices: ProductPriceDto[];
  selectedPrice: ProductPriceDto | null;
  stock: number;
  stocks: Stocks[];
  stores?: {
    byPriceType: Stocks[];
    nowInStores: number;
    shipToStores: number;
  } | null;
  url?: string;
  bonuses?: number;
  usefulInfo: UsefulInfoSectionProduct;
  activeIngredient: ProductActiveIngredientLink;
  seoFacets: ProductSeoFacet[];
  code?: string;
  extId?: string;
  available?: boolean;
  barcodes: string[];
  deliveryAvailable?: boolean;
  type: OrderItemType;
  products?: BundleProductsDto[];
  aiSummary?: string;
  seoDescription?: string;
  seoTitle?: string;
  relCanonical?: string;
}

export interface ProductSeoFacet {
  code: ProductAttributeId | string;
  name: string;
  values: ProductSeoFacetValue[];
}

export interface ProductSeoFacetValue {
  name: string;
  route: { url: string; seo: string };
  link?: RouteLocationRaw;
}

export interface UsefulInfoSectionProduct {
  releaseForm: UsefulInfoForProduct;
  activeIngredient: UsefulInfoForProduct;
}

export interface ProductIdOptions {
  sectionName: string;
  optionList: ProductIdOptionItem[];
}

export interface ProductIdOptionItem {
  name: string;
  active: boolean;
  disabled: boolean;
  id?: string;
}

export interface GetStoresResponse {
  metroInfo: Array<StoreMetroDto>;
  priceInfo: Array<PriceInfoDto>;
  stockInfo: Array<StoreStockDto>;
  storeInfo: Array<StoreInfoDto>;
}

export interface PriceInfoDto {
  productCode: string;
  prices: Array<{
    type: PriceTypes;
    price: number;
    active: boolean;
  }>;
}

export interface StoreMetroDto {
  id: string;
  color: string;
  name: string;
}

export interface StoreStockDto {
  productCode: string;
  stores: Array<{
    stock: number;
    store: string;
  }>;
}

export interface StoreInfoDto {
  id: string;
  is24Hour: boolean;
  name: string;
  storeId: string;
  typeId: string;
  workTime: string;
  storeInfo: {
    address: string;
    baseStoreId: string;
    email: string;
    latitude: number;
    legalEntityIds: Array<any>;
    longitude: number;
    metroIds: Array<string>;
    phone: string;
    regionIds: Array<string>;
  };
}

export interface PharmacyInfoItemBrand {
  id: number;
  logoUrl: string;
  markerColor: string;
}

export interface PharmacyInfoItem
  extends Pick<StoreInfoDto, 'id' | 'is24Hour' | 'name' | 'workTime'> {
  address: string;
  latitude: number;
  longitude: number;
  phone: string;
  metroName?: string;
  metroColor?: string;
  stock: ServerCheckoutPharmacyInfo['stocks'] | PharmacyStock;
  stockCount?: number;
  stockCountToday?: number;
  shippingTime?: string;
  price: number;
  priceType?: ProductExpirationDateType;
  schedule?: ISchedule;
  distance?: number;
  subway?: ISubway;
  name: string;
  brand?: PharmacyInfoItemBrand;
}

export interface PharmacyStorehouse {
  id: string;
  name: string;
  shippingTime: string;
  stock: PharmacyInfoItem['stock'];
}

export interface GetPharmaciesResponse {
  storehouses: PharmacyStorehouse[];
  stores: PharmacyInfoItem[];
}

interface ISubway {
  code: number;
  color: string;
  name: string;
}

export interface ProductIdRelatedProducts {
  analogues: ProductCardData[];
  recommended: ProductCardData[];
}

export interface CalculaceTotalPriceData {
  cartId: string;
  isPromoEnabled: boolean;
  isLoyaltyEnabled: boolean;
  isFlexPromoEnabled: boolean;
  customer: {
    id: string;
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    loyaltyCard: string;
  };
  items: Array<{
    idRowCart: string;
    productId: string;
    extId: string;
    name: string;
    quantity: number;
    price: number;
    originalPrice: number;
    priceNoDiscount: number;
  }>;
}

export type GetProductAnaloguesResponse = AbstractApiBody<
  ResponseGetProductAnalogues,
  AnaloguesPageData
>;
