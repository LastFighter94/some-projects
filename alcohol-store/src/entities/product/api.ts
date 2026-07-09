import type { RawAxiosRequestConfig } from 'axios';
import { axios, type ServerAbstractPaginationResponse } from '@/app/api';
import { serverLog } from '~/shared/lib/server-log.ts';
import { checkoutApi } from '~/entities/checkout/api';
import {
  type BasePageResponseProductSearchDto,
  type ProductSearchDto,
  type ProductFromList,
} from '~/entities/product/model/server-model.ts';
import { ProductLinkType } from '~/entities/product/model/constants/constants';
import type { GetProductByIdResponse } from '~/entities/product/model/endpoint-response';
import type {
  ProductDto,
  ProductSuggests,
} from '~/entities/product/model/product';
import type {
  GetStoresResponse,
  StoresInfoItem,
  ProductIdRelatedProducts,
} from '~/entities/product/model/our-model';

const productEndpoints = {
  getProductById: (productId: string) =>
    axios.post<GetProductByIdResponse>(
      `/api/v1/product-search/${productId}/ext`,
    ),
  getRecentlyProductsByUrls: (urls: string[]) =>
    axios.post<BasePageResponseProductSearchDto>(
      `/api/v1/product-search/urls/ext`,
      urls,
    ),
  findByIds: (productIds: string[]) =>
    axios.post<BasePageResponseProductSearchDto>(
      '/api/v1/product-search/ids/ext',
      productIds,
    ),
  analogsByProductId: (linkType: ProductLinkType, productId: string) =>
    axios.post<ServerAbstractPaginationResponse<ProductSearchDto>>(
      `/api/v1/product-search/links`,
      {
        linkType,
        productId,
      },
    ),
  getSuggests: (query: string, options?: RawAxiosRequestConfig) =>
    axios.get<ProductSuggests>(
      `/api/v1/product-search/suggest?q=${query}`,
      options,
    ),
};

async function getProductsByIds(
  productIds: string[],
): Promise<ProductSearchDto[] | null> {
  try {
    const { data } = await productEndpoints.findByIds(productIds);

    return data.items;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);

    return null;
  }
}

async function getProductById(productId: string): Promise<ProductDto | null> {
  let res: ProductDto | null = null;

  try {
    const { data } = await productEndpoints.getProductById(productId);
    res = data.data?.result || null;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function getRecentlyProductsByUrls(
  urls: string[],
): Promise<ProductFromList[]> {
  let res: ProductFromList[] = [];

  try {
    const { data } = await productEndpoints.getRecentlyProductsByUrls(urls);
    res = data.items;
  } catch (e) {
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function getStores(
  productId: string | string[],
  emptyStock: boolean = false,
): Promise<GetStoresResponse> {
  const res: GetStoresResponse = {
    storehouses: [],
    stores: [],
  };

  // eslint-disable-next-line no-nested-ternary
  const formattedProductIds = productId
    ? typeof productId === 'string'
      ? [productId]
      : productId
    : undefined;

  try {
    const data = await checkoutApi.getMapStores({
      productIds: formattedProductIds,
      emptyStock,
    });

    data.storehouses.forEach((storehouse: any) => {
      let stock;

      if (storehouse.stock) {
        stock = storehouse.stock;
      }

      res.storehouses.push({
        id: storehouse.locationId,
        name: storehouse.name,
        shippingTime: storehouse.shippingTime,
        stock,
      });
    });

    data.stores.forEach((store: StoresInfoItem) => {
      const { stock } = store;

      res.stores.push({
        id: store.id,
        is24Hour: false,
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

async function analogsByProductId(productId: string) {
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

    if (analogues.items?.length) {
      result.analogues = analogues.items;
    }
    if (recommended.items?.length) {
      result.recommended = recommended.items;
    }
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }
  return result;
}

/**
 * Cписок подсказок для поиска
 */
async function getSuggests(query: string, options?: RawAxiosRequestConfig) {
  let suggests: ProductSuggests | null = null;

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

export default {
  getProductById,
  getProductsByIds,
  analogsByProductId,
  getStores,
  getRecentlyProductsByUrls,
  getSuggests,
};
