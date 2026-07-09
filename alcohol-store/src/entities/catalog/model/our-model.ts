import type { Attribute, FacetDtoTypeEnum } from './endpoint-response.ts';

export enum AllowedCatalogWidgetQueryKey {
  text = 'text',
  page = 'page',
  sort = 'sort',
  desc = 'desc',
}

export interface CatalogAttributeWithType extends Attribute {
  type: typeof FacetDtoTypeEnum.Number | typeof FacetDtoTypeEnum.String;
  index: number;
}
