import {
  AbstractPageResponseFromServer,
  AbstractPaginationFromServer,
  AbstractResponseFromServer,
} from './abstract-from-server.ts';
import { FileDto } from './file.ts';
import { ProductActiveIngredientLink } from './active-ingredient.ts';
import { ProductSearchDto, ProductDto } from './product.ts';
import { UsefulInfoForProduct } from './price.ts';
import { BundleDto } from './bundle.ts';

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

export interface GetBundlesByProductIdsRespone {
  [key: string]: BundleDto[];
}

export interface BasePageResponseProductSearchDto {
  items: Array<ProductSearchDto>;
  total: number;
}

export type ResponseGetProductAnalogues = AbstractPageResponseFromServer<{
  analogs: AbstractPaginationFromServer<ProductSearchDto>;
  certificates: FileDto[];
  links: {
    Analogs: BasePageResponseProductSearchDto;
  };
}>;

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

// attributes
//   :
// {Форма выпуска: "Таблетка", Дозировка активного вещества: "680 мг+ 80 мг", Вкус: "Мята",…}
// current
//   :
//   true
// id
//   :
//   "63f9249c-07f3-4054-972a-bf6c90f34775"
// inStock
//   :
//   true
// url
//   :
//   "renni-tabl-zhev-s-mjatnym-vkusom-b-sakhara-n48-38540"
