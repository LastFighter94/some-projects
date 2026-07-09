import { ProductFilterCriteria } from '@/api/generated/product';

// TODO: попросить передалть с set на нормальный массив
export const filterEmptyState: ProductFilterCriteria = {
  // @ts-ignore
  categoryIds: [],
  // @ts-ignore
  labelIds: [],
  // @ts-ignore
  statuses: [],
  hasImage: undefined,
  hasCertificate: undefined,
  hasAbstractBinding: undefined,
};
