import { ProductCardData } from '@/features/product/card';
import {
  BreadcrumbFromServer,
  FileFromServer,
  ProductActiveIngredient,
  ProductAttributeFromServer,
} from '@/entities/product';

export interface OspPageData {
  title: string;
  breadcrumbs: BreadcrumbFromServer[];
  productForm: string[];
  products: ProductCardData[];
  activeIngredients: ProductActiveIngredient[];
  attributes: ProductAttributeFromServer[];
  minPrice: number;
  maxPrice: number;
  images: FileFromServer[];
  certificates: FileFromServer[];
  analogues: ProductCardData[];
  productsIds: string[];
  latinName: string;
}

export const defaultOspPageData = {
  title: '',
  breadcrumbs: [],
  products: [],
  productForm: [],
  analogues: [],
  activeIngredients: [],
  attributes: [],
  images: [],
  certificates: [],
  minPrice: 0,
  maxPrice: 0,
  productsIds: [],
  latinName: '',
};
