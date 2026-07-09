import { ProductPageType } from '~/entities/product/model/constants/constants';

export interface BreadcrumbFromServer {
  name?: string;
  type?: ProductPageType;
  url?: string;
}
