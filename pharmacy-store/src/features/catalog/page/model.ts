import { CatalogPageData } from '@/entities/catalog';

export interface AdParams {
  containerId: string;
  p1: string;
  p2: string;
}

export type CustomTitleFn = (page: CatalogPageData) => string;
