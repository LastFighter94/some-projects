import type { RouteLocationRaw } from 'vue-router';
import { ProductAttributeId } from '~/entities/product/model/constants/constants';

export type ProductIdPageAttribute = {
  groups: {
    specification: ProductIdPageAttributeItem[];
    instruction: ProductIdPageAttributeItem[];
    main: ProductIdPageAttributeItem[];
    warnings: ProductIdPageAttributeItem[];
  };
  all: {
    [key in ProductAttributeId]?: ProductIdPageAttributeItem;
  };
};

export interface ProductIdPageAttributeItem {
  label: string;
  value: string;
  link?: RouteLocationRaw;
  order?: number;
  code: ProductAttributeId;
}
