import { useCookie, useRuntimeConfig } from 'nuxt/app';
import { RouteRecordName } from 'vue-router';
import { axios } from '@/app/api';
import { THEME } from '@/shared/lib/theme';
import { getCatalogPageType } from '@/router';
import {
  CatalogPageData,
  CatalogPageRequest,
  CategoryCatalogPageRequest,
  AlphabetCatalogPageRequest,
  AlphabetCatalogPageResponse,
  ProductCategoryResponse,
  SearchPageRequest,
  SearchResponseProductSearchDto,
  BasePageResponseProductSearchDto,
  CatalogPageApiResponse,
  CategoryDto,
} from './model';
import {
  getAlphabetCatalogPageData,
  getBreadcrumbs,
  getDefaultCatalogPageData,
} from './composables/get-api-tools.ts';
import { BreadcrumbFromServer } from '@/entities/product';
import { productCardAdapter, ProductCardData } from '@/features/product/card';
import { serverLog } from '@/shared/lib/server-log.ts';
import { getErrorMessage } from '@/shared/lib/get-error-message.ts';
import { DeliveryTypeEnum } from '@/features/header/region-get-method-modal/model.ts';

export default {
  getCatalogPage,
  getCatalogProductsByIds,
};

const catalogEndpoints = {
  findByIdOrUrl: (req: CategoryCatalogPageRequest) =>
    axios.post<ProductCategoryResponse>(
      `/api/v1/product-search/category/ext`,
      req,
    ),
  findProducts: (req: SearchPageRequest) =>
    axios.post<SearchResponseProductSearchDto>(
      `/api/v1/product-search/ext`,
      req,
    ),
  getActiveIngredient: (req: AlphabetCatalogPageRequest) =>
    axios.post<AlphabetCatalogPageResponse>(
      '/api/v1/product-search/active-ingredient',
      req,
    ),
  getManufacturer: (req: AlphabetCatalogPageRequest) =>
    axios.post<AlphabetCatalogPageResponse>(
      '/api/v1/product-search/manufacturer',
      req,
    ),
  findByIds: (productIds: string[]) =>
    axios.post<BasePageResponseProductSearchDto>(
      '/api/v1/product-search/ids/ext',
      productIds,
    ),
};

async function getCatalogPage(
  routeName: RouteRecordName,
  req: CatalogPageRequest = { page: 1, size: 100 },
): Promise<CatalogPageApiResponse> {
  const {
    public: { theme },
  } = useRuntimeConfig();
  const currentTheme = theme as THEME;
  const catalogPageType = getCatalogPageType(routeName);
  let catalogRequest: Promise<CatalogPageApiResponse>;

  if (catalogPageType.isPromotionPage) {
    catalogRequest = getProductPageByIds(currentTheme, req);
  } else if (catalogPageType.isSearchPage) {
    catalogRequest = getSearchPage(currentTheme, req);
  } else if (catalogPageType.isMnnPage) {
    catalogRequest = getMnnPage(currentTheme, req);
  } else if (catalogPageType.isManufacturerPage) {
    catalogRequest = getManufacturerPage(currentTheme, req);
  } else {
    catalogRequest = getDefaultPage(currentTheme, req);
  }

  return catalogRequest;
}

async function getDefaultPage(
  theme: THEME,
  req: CategoryCatalogPageRequest = { page: 1, size: 100 },
): Promise<CatalogPageApiResponse> {
  const apiResponse: CatalogPageApiResponse = {
    sourceData: null,
    formattedData: null,
    errorMessage: null,
  };

  try {
    const storeIdCookie = useCookie('storeId');
    const shippingMethodCookie = useCookie('shippingMethod');
    if (storeIdCookie.value && shippingMethodCookie.value) {
      req.storeId = storeIdCookie.value;
      req.shippingMethod = shippingMethodCookie.value as DeliveryTypeEnum;
    }

    const { data } = await catalogEndpoints.findByIdOrUrl(req);
    const server = data?.data;

    apiResponse.sourceData = data;

    const page: CatalogPageData = {
      ...getDefaultCatalogPageData(theme, req, data, false),
      id: server?.id || '',
      title: server?.name || '',
      decName: server?.decName || '',
      breadcrumbs: getBreadcrumbs(data, server?.name),
      certificates: server?.certificates || [],
      seoText: server?.seoText,
      seoTextBaseRegion: server?.seoTextBaseRegion,
      seoH1: server?.seoH1,
    };

    if (server?.children?.length) {
      page.subsections = server.children.filter(
        (category) => !!(category.url && category.name),
      ) as Array<Required<CategoryDto>>;
    }

    apiResponse.formattedData = page;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
    apiResponse.errorMessage = getErrorMessage('getDefaultPage', e);
  }

  return apiResponse;
}

async function getSearchPage(
  theme: THEME,
  req: SearchPageRequest = { page: 1, size: 100 },
): Promise<CatalogPageApiResponse> {
  const apiResponse: CatalogPageApiResponse = {
    sourceData: null,
    formattedData: null,
    errorMessage: null,
  };

  try {
    const storeIdCookie = useCookie('storeId');
    const shippingMethodCookie = useCookie('shippingMethod');
    if (storeIdCookie.value && shippingMethodCookie.value) {
      req.storeId = storeIdCookie.value;
      req.shippingMethod = shippingMethodCookie.value as DeliveryTypeEnum;
    }
    const { data } = await catalogEndpoints.findProducts(req);

    apiResponse.sourceData = data;

    // добавим поисковый запрос в хлебные крошки
    if (req.filters?.q) {
      if (!data.metadata) {
        data.metadata = {};
      }

      if (!data.metadata.breadcrumbs) {
        data.metadata.breadcrumbs = [];
      }

      data.metadata?.breadcrumbs.push({
        name: req.filters?.q,
        url: '1',
      } as BreadcrumbFromServer);
    }

    apiResponse.formattedData = {
      ...getDefaultCatalogPageData(theme, req, data, true),
      breadcrumbs: getBreadcrumbs(data),
    } satisfies CatalogPageData;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
    apiResponse.errorMessage = getErrorMessage('getSearchPage', e);
  }

  return apiResponse;
}

async function getMnnPage(
  theme: THEME,
  req: AlphabetCatalogPageRequest = { page: 1, size: 100 },
): Promise<CatalogPageApiResponse> {
  const apiResponse: CatalogPageApiResponse = {
    sourceData: null,
    formattedData: null,
    errorMessage: null,
  };

  try {
    const { data } = await catalogEndpoints.getActiveIngredient(req);

    apiResponse.sourceData = data;
    apiResponse.formattedData = getAlphabetCatalogPageData(theme, req, data);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
    apiResponse.errorMessage = getErrorMessage('getMnnPage', e);
  }

  return apiResponse;
}

async function getManufacturerPage(
  theme: THEME,
  req: AlphabetCatalogPageRequest = { page: 1, size: 100 },
): Promise<CatalogPageApiResponse> {
  const apiResponse: CatalogPageApiResponse = {
    sourceData: null,
    formattedData: null,
    errorMessage: null,
  };

  try {
    const { data } = await catalogEndpoints.getManufacturer(req);

    apiResponse.sourceData = data;
    apiResponse.formattedData = getAlphabetCatalogPageData(theme, req, data);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
    apiResponse.errorMessage = getErrorMessage('getManufacturerPage', e);
  }

  return apiResponse;
}

async function getProductPageByIds(
  theme: THEME,
  req: SearchPageRequest = { page: 1, size: 100 },
): Promise<CatalogPageApiResponse> {
  const apiResponse: CatalogPageApiResponse = {
    sourceData: null,
    formattedData: null,
    errorMessage: null,
  };

  try {
    const { data } = await catalogEndpoints.findProducts(req);

    apiResponse.sourceData = data;
    apiResponse.formattedData = {
      ...getDefaultCatalogPageData(theme, req, data, false),
    };
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
    apiResponse.errorMessage = getErrorMessage('getProductPageByIds', e);
  }

  return apiResponse;
}

async function getCatalogProductsByIds(
  productIds: string[],
  sectionName: string,
): Promise<ProductCardData[] | null> {
  try {
    const {
      public: { theme },
    } = useRuntimeConfig();
    const { data } = await catalogEndpoints.findByIds(productIds);

    return productCardAdapter.list(theme as THEME, data.items, sectionName);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}
