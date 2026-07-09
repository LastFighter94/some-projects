import { RouterNames } from '@/router/model.ts';

export enum CatalogTemplatePageEvents {
  updateSearch = 'update:search',
  updatePageSize = 'update:page-size',
  updateSort = 'update:sort',
  updateActivePage = 'update:active-page',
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
