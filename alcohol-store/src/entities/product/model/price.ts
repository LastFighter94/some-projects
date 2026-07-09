import { ProductExpirationDateType } from '~/entities/product/model/constants/constants';

interface DefaultProductPrice<T = ProductExpirationDateType> {
  type: T;
  active: boolean;
  price: number;
}
export interface CustomerProductPrice
  extends DefaultProductPrice<ProductExpirationDateType.CUSTOMER> {
  priceNoDiscount?: number;
  rate?: number;
}
export type ProductPriceDto =
  | CustomerProductPrice
  | DefaultProductPrice<ProductExpirationDateType.DIS_45>
  | DefaultProductPrice<ProductExpirationDateType.DIS_23>
  | DefaultProductPrice<ProductExpirationDateType.DIS_11>;

interface ProductPriceRange {
  min: number;
  max: number;
  total: number;
}
export type UsefulInfoForProduct = ProductPriceRange;
export type ProductPriceInfo = ProductPriceRange;
