import { ProductCardData } from '@/features/product/card';

export interface ProductTabForMainPage {
  id: string;
  title: string;
  productIds: string[];
  productIdsUsed: string[];
  products: ProductCardData[];
  fullyLoaded: boolean;
  viewedProductsByIndex: number;
  sortIndex: number;
}
