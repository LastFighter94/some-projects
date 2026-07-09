import { FileDto, ProductExpirationDateType } from '@/entities/product';

export interface IBundleSwiperItem {
  productId: string;
  name: string;
  url: string;
  mainImage?: FileDto | null;
  price: {
    price: number;
    priceNoDiscount?: number;
    originalPrice: number;
    promoDiscount: number;
    type: ProductExpirationDateType;
  };
}
