import {
  AbstractResponseFromServer,
  FileFromServer,
  ProductActiveIngredientFromServer,
  ProductAttributeFromServer,
  ProductSearchDto,
} from '@/entities/product';

export interface OspFromServer extends AbstractResponseFromServer {
  data: {
    activeIngredients?: ProductActiveIngredientFromServer[] | null;
    analogs?: { items: ProductSearchDto[]; total: number } | null;
    name: string;
    url: string;
    attributes?: ProductAttributeFromServer[] | null;
    certificates?: FileFromServer[] | null;
    images?: FileFromServer[] | null;
    products?: ProductSearchDto[] | null;
    productForms?: string[] | null;
  };
}

export interface OspLettersResponse {
  en: {
    [key: string]: boolean;
  };
  num: boolean;
  ru: {
    [key: string]: boolean;
  };
}

export type OspItemsResponseById = Array<{
  name: string;
  url: string;
}>;
