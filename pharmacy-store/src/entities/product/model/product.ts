import { FileDto, MediaDto } from './file.ts';
import { LabelDto } from './label.ts';
import { AttributeDto, ProductAttributeWithSeoDto } from './attribute.ts';
import { ProductPriceDto } from './price.ts';
import { ProductStock } from './stock.ts';
import { CategoryDto } from './category.ts';
import { Stocks } from '@/pages/product-id/model';
import { BundleProductsDto, ProductStockType } from '@/entities/product';

interface ProductFromList {
  id: string;
  url: string;
  name: string;
  shortName?: string;
  extId?: string;
  media?: {
    mainImage?: FileDto | null;
  };
  mainImage?: FileDto | null;
  bonuses?: number | null;
  labels?: Array<LabelDto> | null;
  attributes?: Array<AttributeDto> | null;
  price?: ProductPriceDto | null;
  prices?: ProductPriceDto[];
  stock?: ProductStock | null;
  additionalProperties?: {
    bundle: boolean;
    deliveryAvailable: boolean;
    prescription: boolean;
  };
  unionProduct?: {
    name: string;
    url: string;
  };
  stocks?: ProductStockType[];
  sortIndex?: number;
  inPickupStore?: boolean;
  shipToStore?: boolean;
  pickupStoresCount?: number;
  shipToStoresCount?: number;
  aiSummary?: string;
}

export type ProductSearchDto = ProductFromList;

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
  products?: BundleProductsDto[];
  description?: string;
  aiSummary?: string;
  seoDescription?: string;
  seoTitle?: string;
  relCanonical?: string;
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

interface BrandProductLocales {
  countryId: string;
  baseStoreId: string;
}

export interface BrandProduct {
  id?: string;
  createdAt?: string;
  modifiedAt?: string;
  name?: string;
  locales?: BrandProductLocales[];
  productIds?: string[];
  code?: string;
  active?: boolean;
}
