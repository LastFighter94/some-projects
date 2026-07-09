import type { RouteLocationRaw } from 'vue-router';
import type {
  ProductPriceDto,
  UsefulInfoForProduct,
} from '~/entities/product/model/price';
import type { LabelDto } from '~/entities/product/model/label';
import type { Breadcrumb } from '~/shared/ui/breadcrumbs';
import type { ProductIdPageAttribute } from '~/entities/product/model/our-model-attribute';
import type { Stocks } from '~/entities/product/model/product';
import type { BreadcrumbFromServer } from '~/entities/product/model/breadcrumb';
import type { FileDto } from '~/entities/product/model/file';
import type { ProductActiveIngredientLink } from '~/entities/product/model/active-ingredient';
import type { ProductSearchDto } from '~/entities/product/model/server-model';
import type { ServerCheckoutStoresInfo } from '~/entities/checkout/model/server-model';
import type {
  ProductExpirationDateType,
  ProductAttributeId,
} from '~/entities/product/model/constants/constants';
import type { ISchedule } from '~/entities/stores/model/server-model';

export interface StoreInfoItemBrand {
  id: number;
  logoUrl: string;
  markerColor: string;
}

export enum OrderItemType {
  PRODUCT = 'PRODUCT',
  BUNDLE = 'BUNDLE',
}

export interface StoreStock {
  dis45?: number;
  dis23?: number;
  dis11?: number;
  customer?: number;
}

export interface CheckoutInfoItemBrand {
  id: number;
  logoUrl: string;
  markerColor: string;
}

export interface IStoreInfoSchedule {
  monday: IScheduleDay;
  tuesday: IScheduleDay;
  wednesday: IScheduleDay;
  thursday: IScheduleDay;
  friday: IScheduleDay;
  saturday: IScheduleDay;
  sunday: IScheduleDay;
}

export interface IScheduleDay {
  workFrom: string;
  workTo: string;
}

export interface ServerCheckoutStoreInfo {
  locationId: string;
  latitude: number;
  longitude: number;
  address: string;
  workTime: string;
  is24Hour?: boolean;
  name: string;
  subway?: {
    code: number;
    color: string;
    name: string;
  };
  stocks?: {
    [key: string]: StoreStock;
  };
  schedule?: IStoreInfoSchedule;
  brand?: CheckoutInfoItemBrand;
}

export interface ProductIdRelatedProducts {
  analogues: ProductSearchDto[];
  recommended: ProductSearchDto[];
}

export interface ProductIdPageData {
  id: string;
  title: string;
  shortTitle: string;
  recipeChip?: LabelDto | null;
  chips: LabelDto[];
  breadcrumbs: Breadcrumb[];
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
  aiSummary?: string;
}

export interface ProductIdOptions {
  sectionName: string;
  optionList: ProductIdOptionItem[];
}

export interface UsefulInfoSectionProduct {
  releaseForm: UsefulInfoForProduct;
  activeIngredient: UsefulInfoForProduct;
}

export interface ProductSeoFacet {
  code: ProductAttributeId | string;
  name: string;
  values: { name: string; link: RouteLocationRaw }[];
}

export interface ProductIdOptionItem {
  name: string;
  active: boolean;
  disabled: boolean;
  id?: string;
}

export interface StoresInfoDto {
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

interface ISubway {
  code: number;
  color: string;
  name: string;
}

export interface StoresInfoItem
  extends Pick<StoresInfoDto, 'id' | 'is24Hour' | 'name' | 'workTime'> {
  address: string;
  latitude: number;
  longitude: number;
  phone: string;
  metroName?: string;
  metroColor?: string;
  stock: ServerCheckoutStoresInfo['stocks'] | StoreStock;
  stockCount?: number;
  stockCountToday?: number;
  shippingTime?: string;
  price: number;
  priceType?: ProductExpirationDateType;
  schedule?: ISchedule;
  distance?: number;
  subway?: ISubway;
  name: string;
  brand?: StoreInfoItemBrand;
}

export interface StoresStorehouse {
  id: string;
  name: string;
  shippingTime: string;
  stock: StoresInfoItem['stock'];
}

export interface GetStoresResponse {
  storehouses: StoresStorehouse[];
  stores: StoresInfoItem[];
}

export interface BuyOneClickRequest {
  id: string;
  type: OrderItemType;
  priceType: ProductExpirationDateType;
  quantity: number;
  storeId: string;
}
