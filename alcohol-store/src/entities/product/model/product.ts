import type { FileDto, MediaDto } from '~/entities/product/model/file';
import type { LabelDto } from '~/entities/product/model/label';
import type { ProductAttributeWithSeoDto } from '~/entities/product/model/attribute';
import type { ProductPriceDto } from '~/entities/product/model/price';
import type { ProductStock } from '~/entities/product/model/stock';

export interface AttributeDto {
  code: string;
  name: string;
  value: string;
}

export interface CategoryDto {
  id: string;
  name: string;
  url: string;
}

export interface Stocks {
  storesQty: number;
  type: string;
}

export interface IProductIdData {
  id: string;
  available: boolean;
  code: string;
  extId: string;
  name: string;
  pageInfo: string;
  status: string;
  unavailabilityReason: string;
  url: string;
  additionalProperties: {
    bundle: boolean;
    country: string;
    deliveryAvailable: boolean;
  };
  attributes: AttributeDto[];
  barcodes: any;
  category: CategoryDto[];
  labels?: Array<LabelDto> | null;
  media?: {
    mainImage?: FileDto | null;
  };
  prices: any;
  stocks: Stocks[];
}

interface ProductFromDetailedPage {
  id: string;
  url: string;
  name: string;
  code?: string | null;
  extId?: string | null;
  pageInfo?: string | null;
  bonuses?: number | null;
  media?: MediaDto;
  category?: CategoryDto;
  barcodes?: Array<string>;
  labels?: Array<LabelDto>;
  attributes?: Array<AttributeDto>;
  seoFacets?: ProductAttributeWithSeoDto[] | null;
  prices?: ProductPriceDto[];
  price?: ProductPriceDto;
  stock?: ProductStock | null;
  stocks: Stocks[];
  available?: boolean;
  stores?: {
    byPriceType: Stocks[];
    nowInStores: number;
    shipToStores: number;
  };
  additionalProperties?: {
    bundle: boolean;
    deliveryAvailable: boolean;
    prescription: boolean;
  };
  description?: string;
  aiSummary?: string;
}

export type ProductDto = ProductFromDetailedPage;

export interface ProductSuggests {
  suggestions?: string[];
  categories?: {
    id: string;
    name: string;
    url: string;
  }[];
  products?: {
    id: string;
    extId: string;
    name: string;
    url: string;
    mainImage?: FileDto;
    price?: string;
  }[];
}
