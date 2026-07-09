import { type RouteRecordName } from 'vue-router';
import { axios } from '@/app/api';
import {
  type CategoryCatalogWidgetRequest,
  type ProductCategoryResponse,
  type SearchCatalogWidgetRequest,
  type SearchResponseProductSearchDto,
} from './model';
import { serverLog } from '@/shared/lib/server-log.ts';

export const catalogEndpoints = {
  findByIdOrUrl: (req: CategoryCatalogWidgetRequest) =>
    axios.post<ProductCategoryResponse>(
      '/api/v1/product-search/category/ext',
      req,
    ),
  findProducts: (req: SearchCatalogWidgetRequest) =>
    axios.post<SearchResponseProductSearchDto>(
      `/api/v1/product-search/ext`,
      req,
    ),
};

export async function getCatalogPage(
  routeName?: RouteRecordName | null,
  req: CategoryCatalogWidgetRequest = {
    page: 1,
    size: 100,
  },
): Promise<ProductCategoryResponse | null> {
  // возможна дополнительная логика в зависимости от route

  return getDefaultPage(req);
}

async function getDefaultPage(
  req: CategoryCatalogWidgetRequest = {
    page: 1,
    size: 100,
  },
): Promise<ProductCategoryResponse | null> {
  try {
    const response = await catalogEndpoints.findByIdOrUrl(req);

    return response.data ?? null;
  } catch (e) {
    serverLog(e, true);
    return null;
  }
}

export default {
  getCatalogPage,
};
