import type { ProductDto } from '~/entities/product/model/product';
import type { AbstractResponseFromServer } from '~/entities/product/model/abstract-from-server';
import type { ProductActiveIngredientLink } from '~/entities/product/model/active-ingredient';
import type { UsefulInfoForProduct } from '~/entities/product/model/price';
import type { ProductSearchDto } from '~/entities/product/model/server-model';

export interface GetProductByIdResponse extends AbstractResponseFromServer {
  data?: GetProductByIdDataResponse;
}
export interface GetProductByIdDataResponse {
  abstractProduct?: AbstractProductDto | null;
  result?: ProductDto;
  activeIngredient?: ProductActiveIngredientLink | null;
  unionProductInfo?: UsefulInfoForProduct | null;
  activeIngredientInfo?: UsefulInfoForProduct | null;
}

export interface BasePageResponseProductSearchDto {
  items: Array<ProductSearchDto>;
  total: number;
}

// export type ResponseGetProductAnalogues = AbstractPageResponseFromServer<{
//   analogs: AbstractPaginationFromServer<ProductSearchDto>;
//   certificates: FileDto[];
//   links: {
//     Analogs: BasePageResponseProductSearchDto;
//   };
// }>;

export interface AbstractProductDto {
  id?: string;
  name?: string;
  url?: string;
  productsByAttributes?: { [key: string]: { [key: string]: Array<string> } };
  productsByAttributesV2?: Array<AbstractProductAttribute>;
}

export interface AbstractProductAttribute {
  id: string;
  name: string;
  values: Array<AbstractProductAttributeValue>;
}

export interface AbstractProductAttributeValue {
  name: string;
  product: AbstractProductAttributeValueProduct;
}

export interface AbstractProductAttributeValueProduct {
  attributes: {
    [key: string]: string;
  };
  current: boolean;
  id: string;
  inStock: boolean;
  url: string;
}
