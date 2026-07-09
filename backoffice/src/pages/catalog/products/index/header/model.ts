import { ProductFilterCriteria } from '@/api/generated/product';
import { translate } from '@/utils/i18n';

export enum HeaderEvents {
  updateValue = 'update:value',
  add = 'add',
  delete = 'delete',
}

export interface Filter {
  search: undefined | string;
  filters: ProductFilterCriteria
}

export const columns = [
  {
    id: 'categoryIds',
    label: translate('page.catalog-products.category'),
    visible: true,
  },
  {
    id: 'labelIds',
    label: translate('page.catalog-products.label'),
    visible: true,
  },
  {
    id: 'statuses',
    label: translate('page.catalog-products.status'),
    visible: true,
  },
  {
    id: 'hasImage',
    label: translate('page.catalog-products.hasImage'),
    visible: true,
  },
  {
    id: 'hasCertificate',
    label: translate('page.catalog-products.hasCertificate'),
    visible: true,
  },
  {
    id: 'hasAbstractBinding',
    label: translate('page.catalog-products.hasAbstractBinding'),
    visible: true,
  },
];
