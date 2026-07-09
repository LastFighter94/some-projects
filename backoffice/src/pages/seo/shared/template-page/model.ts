import { RouterNames } from '@/router/model.ts';

export enum CatalogTemplatePageEvents {
  updateSearch = 'update:search',
}

export interface FilterType {
  [key: string]: any
}

export interface CatalogTemplatePageRouteObject {
  name: RouterNames,
  params?: {
    id: string
  }
}
