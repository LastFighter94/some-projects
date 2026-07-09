import { ProductAttributeId } from '~/entities/product/model/constants/constants';

type ProductAttributeCode = ProductAttributeId | string;
export interface ProductAttributeFromServer {
  code?: ProductAttributeId;
  name?: string;
  value?: string;
  url?: string;
}
export type AttributeDto = Omit<ProductAttributeFromServer, 'code'> & {
  code?: ProductAttributeCode;
};

export interface ProductAttributeWithSeoDto extends Required<AttributeDto> {
  seoFacet: string;
}
export type AttributeWithSeoDto = ProductAttributeWithSeoDto;
