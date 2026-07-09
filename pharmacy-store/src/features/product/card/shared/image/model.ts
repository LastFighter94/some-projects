import { FileDto } from '@/entities/product';

export enum ProductImageSizes {
  XS = 'XS',
  S = 'S',
  M = 'M',
  L = 'L',
  ORIGINAL = 'ORIGINAL',
}

export interface ProductImageProps {
  poster?: FileDto | null;
  size?: ProductImageSizes;
  itempropImage?: string;
  lazyLoading?: boolean;
}

export const ProductImageDefaultProps = {
  size: ProductImageSizes.S,
  itempropImage: '',
  lazyLoading: true,
};
