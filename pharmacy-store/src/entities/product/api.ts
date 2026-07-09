import { navigateTo, type NuxtApp } from 'nuxt/app';
import { RawAxiosRequestConfig } from 'axios';
import { ApiError, axios, ServerAbstractPaginationResponse } from '@/app/api';
import {
  BasePageResponseProductSearchDto,
  BuyOneClickRequest,
  GetPharmaciesResponse,
  GetProductByIdResponse,
  GetStoresResponse,
  PharmacyInfoItem,
  ProductAnalogRequest,
  ProductIdPageData,
  ProductIdRelatedProducts,
  ProductLinkType,
  ProductSearchDto,
  ProductSuggests,
  BrandProduct,
  RequestForProductAnalogues,
  ResponseGetProductAnalogues,
  BundleSearchByProductIdsRequest,
  GetBundlesByProductIdsRespone,
  GetByIdFullDataResponse,
  GetProductAnaloguesResponse,
  CalculaceTotalPriceData,
} from './model';
import { AnaloguesPageData } from '@/entities/product/model/our-model';
import { productCardAdapter, ProductCardData } from '@/features/product/card';
import { THEME } from '@/shared/lib/theme';
import { breadcrumbAdapter } from '@/entities/breadcrumb';
import {
  checkoutApi,
  CheckoutSendOrderResponse,
  PharmacyStock,
} from '@/entities/checkout';
import { routerPath, routerPathContext } from '@/router';
import { getProductPageAdapter } from '@/entities/product/composables/get-page';
import { GtmTypesSectionNames } from '@/features/analytics/gtm';
import { serverLog } from '@/shared/lib/server-log.ts';
import { getErrorMessage } from '@/shared/lib/get-error-message.ts';

export default {
  getSimilarProducts,
  getById,
  getPharmacies,
  getAnalogues: getProductAnalogues,
  analogsByAttribute,
  analogsByProductId,
  getProductByUrls,
  getSuggests,
  buyOneClick,
  getBrandProduct,
  setImportantProduct,
  getProductByExtIds,
  getBundleById,
  getBundlesByProductIds,
  getByIdFullData,
  calculaceTotalPrice,
};

const productEndpoints = {
  getBrandProduct: (code: string) =>
    axios.get<BrandProduct>(`/api/v1/cms/product-collections/code/${code}`),
  getSimilarProducts: (req: { productId: string }) =>
    axios.post<BasePageResponseProductSearchDto>(
      '/api/v1/product-search/similarity',
      req,
    ),
  getById: (id: string) =>
    axios.post<GetProductByIdResponse>(`/api/v1/product-search/${id}/ext`),
  getBundleById: (id: string) =>
    axios.post<GetProductByIdResponse>(`/api/v1/bundle-search/${id}/ext`),
  getBundlesByProductIds: (req: BundleSearchByProductIdsRequest) =>
    axios.post<GetBundlesByProductIdsRespone>(
      `/api/v1/bundle-search/productIds`,
      req,
    ),
  getPharmacies: (productId: string) =>
    axios.post<GetStoresResponse>(`/api/v1/product-map/${productId}`),
  getAnalogues: (req: RequestForProductAnalogues) =>
    axios.post<ResponseGetProductAnalogues>(
      `/api/v1/product-search/union/analog/ext`,
      req,
    ),
  analogsByAttribute: (req: ProductAnalogRequest) =>
    axios.post<BasePageResponseProductSearchDto>(
      `/api/v1/product-search/analog/ext`,
      req,
    ),
  analogsByProductId: (linkType: ProductLinkType, productId: string) =>
    axios.post<ServerAbstractPaginationResponse<ProductSearchDto>>(
      `/api/v1/product-search/links`,
      {
        linkType,
        productId,
      },
    ),
  getProductsByUrls: (urls: string[]) =>
    axios.post<BasePageResponseProductSearchDto>(
      `/api/v1/product-search/urls/ext`,
      urls,
    ),
  getSuggests: (query: string, options?: RawAxiosRequestConfig) =>
    axios.get<ProductSuggests>(
      `/api/v1/product-search/suggest?q=${query}`,
      options,
    ),
  buyOneClick: (data: BuyOneClickRequest) =>
    axios.post<Exclude<CheckoutSendOrderResponse, null>>(
      '/api/v2/oms-client/orders/one-click',
      data,
    ),
  setImportantProduct: (extId: string) =>
    axios.put(`/api/v1/lnp/special_product?value=${extId}`),
  getProductByExtIds: (extIds: string[]) =>
    axios.post<BasePageResponseProductSearchDto | null>(
      '/api/v1/product-search/ext-ids',
      extIds,
    ),
  calculaceTotalPrice: (data: CalculaceTotalPriceData) =>
    axios.post<CalculaceTotalPriceData | null>(
      '/api/v1/lnp/calculateCart',
      data,
    ),
};

async function getSimilarProducts(
  req: { productId: string },
  theme: THEME,
): Promise<ProductCardData[]> {
  let products: ProductCardData[] = [];

  try {
    const { data } = await productEndpoints.getSimilarProducts(req);

    products = productCardAdapter.list(theme, data?.items);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
  return products;
}

async function getProductByUrls(
  urls: string[],
  theme: THEME,
  sectionName: string,
): Promise<ProductCardData[]> {
  let products: ProductCardData[] = [];

  try {
    const { data } = await productEndpoints.getProductsByUrls(urls);

    products = productCardAdapter.list(theme, data?.items, sectionName);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return products;
}

async function analogsByAttribute(
  req: ProductAnalogRequest,
  theme: THEME,
  sectionName: string,
): Promise<ProductCardData[]> {
  let products: ProductCardData[] = [];

  try {
    const { data } = await productEndpoints.analogsByAttribute(req);

    products = productCardAdapter.list(theme, data?.items, sectionName);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return products;
}

async function analogsByProductId(productId: string, theme: THEME) {
  const result: ProductIdRelatedProducts = {
    analogues: [],
    recommended: [],
  };

  try {
    const { data: analogues } = await productEndpoints.analogsByProductId(
      ProductLinkType.ANALOGS,
      productId,
    );
    const { data: recommended } = await productEndpoints.analogsByProductId(
      ProductLinkType.UPSELLING,
      productId,
    );

    if (analogues?.items?.length) {
      result.analogues = productCardAdapter.list(
        theme,
        analogues.items,
        GtmTypesSectionNames.ANALOGUES_FROM_PRODUCT,
      );
    }
    if (recommended?.items?.length) {
      result.recommended = productCardAdapter.list(
        theme,
        recommended.items.sort((a, b) => {
          const aSortIndex = a.sortIndex ? a.sortIndex : 99;
          const bSortIndex = b.sortIndex ? b.sortIndex : 99;
          return aSortIndex - bSortIndex;
        }),
        GtmTypesSectionNames.RECOMMENDATIONS,
      );
    }
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return result;
}

async function getProductAnalogues(
  url: string,
  theme: THEME,
  includeOutOfStock: boolean = false,
): Promise<GetProductAnaloguesResponse> {
  const apiResponse: GetProductAnaloguesResponse = {
    sourceData: null,
    formattedData: null,
    errorMessage: null,
  };

  try {
    const { data } = await productEndpoints.getAnalogues({
      page: 1,
      size: 100,
      filters: {
        productUnion: url,
        linkType: ProductLinkType.ANALOGS,
        linkTypes: [ProductLinkType.ANALOGS],
      },
      includeOutOfStock,
    });

    apiResponse.sourceData = data;

    const serverData = data.data;
    const pageData: AnaloguesPageData = {
      title: serverData.name || '',
      breadcrumbs: [],
      minPrice: 0,
      analogues: [],
      certificates: serverData.certificates || [],
      links: [],
    };

    if (data?.metadata?.breadcrumbs?.length) {
      pageData.breadcrumbs = breadcrumbAdapter(
        data.metadata.breadcrumbs,
        serverData?.name ? `Аналоги ${serverData.name}` : '',
      );
    }

    if (serverData.analogs?.items) {
      const analogues = productCardAdapter.list(
        theme,
        serverData.analogs.items,
        GtmTypesSectionNames.ANALOG_FROM_OSP,
      );

      pageData.analogues = analogues;
      pageData.minPrice = Math.min(
        ...analogues.map((item) => item.price.value),
      );
    }

    if (serverData.links) {
      const links = productCardAdapter.list(
        theme,
        serverData.links.Analogs.items,
        GtmTypesSectionNames.ANALOG_FROM_OSP,
      );
      pageData.links = links;
    }

    apiResponse.formattedData = pageData;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
    apiResponse.errorMessage = getErrorMessage('getProductAnalogues', e);
  }

  return apiResponse;
}

async function getById(
  id: string,
  theme: THEME,
): Promise<ProductIdPageData | null> {
  const routerManager = routerPathContext();

  try {
    const { data } = await productEndpoints.getById(id);

    return getProductPageAdapter(routerManager, data, theme);
  } catch (e) {
    const error = e as ApiError;

    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    if (
      error &&
      error.response &&
      error.response.data &&
      'error' in error.response.data &&
      error.response.data.error &&
      error.response.data.error.redirectUrl
    ) {
      const list = error.response.data.error.redirectUrl.split('/');
      const uuid = list[list.length - 1];

      if (uuid) {
        navigateTo(routerManager.categoryId({ id: uuid }));
      }
    }

    return null;
  }
}

// эксперементальная функция которая расширяет
async function getByIdFullData(
  id: string,
  theme: THEME,
  nuxtApp: NuxtApp,
): Promise<GetByIdFullDataResponse> {
  let sourceData = null;
  let resultData = null;
  let errorMessage = null;

  const routerManager = routerPathContext();

  try {
    const { data } = await productEndpoints.getById(id);

    sourceData = data;
    resultData = getProductPageAdapter(routerManager, data, theme);
  } catch (e) {
    const error = e as ApiError;

    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    errorMessage = error?.toString() || 'no error in fn getByIdFullData';

    // @ts-ignore
    if (error?.stack) {
      errorMessage = `${errorMessage}\n${error?.stack?.toString() || ''}`;
    }

    if (
      error &&
      error.response &&
      error.response.data &&
      'error' in error.response.data &&
      error.response.data.error &&
      error.response.data.error.redirectUrl
    ) {
      const list = error.response.data.error.redirectUrl.split('/');
      const uuid = list[list.length - 1];

      if (uuid) {
        nuxtApp.runWithContext(() =>
          navigateTo(routerManager.categoryId({ id: uuid })),
        );
      }
    }
  }

  return {
    sourceData,
    data: resultData,
    errorMessage,
  };
}

async function getBundleById(
  id: string,
  theme: THEME,
): Promise<ProductIdPageData | null> {
  const routerManager = routerPathContext();

  try {
    const formmattedId = String(id as string)
      .replace(/\//g, '')
      .trim();

    const { data } = await productEndpoints.getBundleById(formmattedId);

    return getProductPageAdapter(routerManager, data, theme);
  } catch (e) {
    serverLog(e, true);
    const error = e as ApiError;

    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    if (
      error &&
      error.response &&
      error.response.data &&
      'error' in error.response.data &&
      error.response.data.error &&
      error.response.data.error.redirectUrl
    ) {
      const list = error.response.data.error.redirectUrl.split('/');
      const uuid = list[list.length - 1];

      if (uuid) {
        navigateTo(routerManager.categoryId({ id: uuid }));
      }
    }

    return null;
  }
}

async function getBundlesByProductIds(
  req: BundleSearchByProductIdsRequest,
): Promise<GetBundlesByProductIdsRespone | null> {
  try {
    const { data } = await productEndpoints.getBundlesByProductIds(req);

    return data;
  } catch (e) {
    console.log(e);
    const error = e as ApiError;

    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    if (
      error &&
      error.response &&
      error.response.data &&
      'error' in error.response.data &&
      error.response.data.error &&
      error.response.data.error.redirectUrl
    ) {
      const list = error.response.data.error.redirectUrl.split('/');
      const uuid = list[list.length - 1];

      if (uuid) {
        navigateTo(routerPath.categoryId({ id: uuid }));
      }
    }

    return null;
  }
}

async function getProductByExtIds(
  extIds: string[],
): Promise<BasePageResponseProductSearchDto | null> {
  try {
    const { data } = await productEndpoints.getProductByExtIds(extIds);

    return data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return null;
}

async function calculaceTotalPrice(
  params: CalculaceTotalPriceData,
): Promise<CalculaceTotalPriceData | null> {
  try {
    const { data } = await productEndpoints.calculaceTotalPrice(params);

    return data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return null;
}

/**
 * Cписок аптек с координатами
 */
async function getPharmacies(
  productId: string | string[],
  emptyStock: boolean = false,
  bundleIds: string | string[] = '',
): Promise<GetPharmaciesResponse> {
  const res: GetPharmaciesResponse = {
    storehouses: [],
    stores: [],
  };

  // eslint-disable-next-line no-nested-ternary
  const formattedBundleIds = bundleIds
    ? typeof bundleIds === 'string'
      ? [bundleIds]
      : bundleIds
    : undefined;

  // eslint-disable-next-line no-nested-ternary
  const formattedProductIds = productId
    ? typeof productId === 'string'
      ? [productId]
      : productId
    : undefined;

  // для формирования стоков - если у нас 1 товар или 1 набор (для страницы товара или набора используем)
  let productBundleId = null;

  if (typeof productId === 'string' && productId) {
    productBundleId = productId;
  } else if (typeof bundleIds === 'string' && bundleIds) {
    productBundleId = bundleIds;
  }

  try {
    const data = await checkoutApi.getMapPharmacies({
      productIds: formattedProductIds,
      bundleIds: formattedBundleIds,
      emptyStock,
    });

    data.storehouses.forEach((storehouse) => {
      let stock: PharmacyInfoItem['stock'];

      if (typeof productBundleId === 'string' && productBundleId) {
        stock =
          storehouse.stocks && storehouse.stocks[productBundleId]
            ? storehouse.stocks[productBundleId]
            : {};
      } else if (storehouse.stocks) {
        stock = storehouse.stocks;
      }

      res.storehouses.push({
        id: storehouse.locationId,
        name: storehouse.name,
        shippingTime: storehouse.shippingTime,
        stock,
      });
    });

    data.stores.forEach((store) => {
      let stock: PharmacyInfoItem['stock'];
      if (typeof productBundleId === 'string' && productBundleId) {
        stock =
          store.stocks && store.stocks[productBundleId]
            ? store.stocks[productBundleId]
            : {};
      } else {
        stock = store.stocks;
      }

      res.stores.push({
        id: store.id,
        is24Hour: store.schedule?.is24Hour || store.is24Hour || false,
        name: store.name,
        workTime: store.workTime,
        address: store.address,
        latitude: store.latitude,
        longitude: store.longitude,
        phone: '',
        metroName: store.subway ? store.subway.name : '',
        metroColor: store.subway ? store.subway.color : '',
        stock,
        price: 0,
        brand: store.brand,
      });
    });
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function getBrandProduct(code: string) {
  let brandProduct: BrandProduct = {};

  try {
    const { data } = await productEndpoints.getBrandProduct(code);

    brandProduct = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return brandProduct;
}

/**
 * Cписок поскзаок для поиска
 */
async function getSuggests(query: string, options?: RawAxiosRequestConfig) {
  let suggests: ProductSuggests = {};

  try {
    const { data } = await productEndpoints.getSuggests(query, options);

    suggests = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return suggests;
}

async function buyOneClick(
  req: BuyOneClickRequest,
): Promise<CheckoutSendOrderResponse> {
  try {
    const { data } = await productEndpoints.buyOneClick(req);

    return data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}

async function setImportantProduct(extId: string): Promise<void> {
  try {
    await productEndpoints.setImportantProduct(extId);
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
}
