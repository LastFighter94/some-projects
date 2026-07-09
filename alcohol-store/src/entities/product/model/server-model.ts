import type { FileDto } from '~/entities/product/model/file';
import type { LabelDto } from '~/entities/product/model/label';
import type { AttributeDto } from '~/entities/product/model/product';
import type { ProductPriceDto } from '~/entities/product/model/price';
import type { ProductStock } from '~/entities/product/model/stock';
import type { ProductExpirationDateType } from '~/entities/product/model/constants/constants';

export interface ProductFromList {
  id: number | string;
  url: string;
  name: string;
  shortName?: string;
  extId?: string;
  mainImage?: FileDto | null;
  bonuses?: number | null;
  labels?: Array<LabelDto> | null;
  attributes?: Array<AttributeDto> | null;
  price?: ProductPriceDto | null;
  prices?: ProductPriceDto[];
  stock?: ProductStock | null;
  additionalProperties?: {
    deliveryAvailable: boolean;
    prescription: boolean;
    country?: string;
  };
  unionProduct?: {
    name: string;
    url: string;
  };
  stocks?: ProductExpirationDateType[];
  sortIndex?: number;
  pickupStoresCount?: number;
  inPickupStore?: boolean;
  popularity?: number;
  shipToStore?: boolean;
  shipToStoresCount?: number;
  takeBox?: boolean;
  hasDiscount?: boolean;
  yearsAvailable?: (string | number)[];
  capacity?: (string | number)[];
  available?: boolean;
  city?: string;
  color?: string;
}

export type ProductSearchDto = ProductFromList;

export interface BasePageResponseProductSearchDto {
  items: Array<ProductSearchDto>;
  total: number;
}
