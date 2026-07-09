import { ProductPageType } from './constants';

export interface BreadcrumbFromServer {
  name?: string;
  type?: ProductPageType;
  url?: string;
}
