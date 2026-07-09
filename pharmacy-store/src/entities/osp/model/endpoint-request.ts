import { ProductLinkType } from '@/entities/product';

export interface GetOspRequest {
  productUnion: string;
  linkType: ProductLinkType;
  includeOutOfStock?: boolean;
}
