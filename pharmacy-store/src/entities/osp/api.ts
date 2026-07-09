import { useRuntimeConfig } from 'nuxt/app';
import { AbstractApiBody, axios } from '@/app/api';
import {
  defaultOspPageData,
  GetOspRequest,
  OspFromServer,
  OspItemsResponseById,
  OspLettersResponse,
  OspPageData,
} from './model';
import { productCardAdapter, ProductCardData } from '@/features/product/card';
import { THEME } from '@/shared/lib/theme';
import { breadcrumbAdapter } from '@/entities/breadcrumb';
import {
  attributeSortOrder,
  ProductActiveIngredientFromServer,
  ProductLinkType,
} from '@/entities/product';
import { GtmTypesSectionNames } from '@/features/analytics/gtm';
import { serverLog } from '@/shared/lib/server-log.ts';
import { getErrorMessage } from '@/shared/lib/get-error-message.ts';

export default {
  get: getOspPage,
  getLetters,
  getLetterById,
};

const ospEndpoints = {
  getPage: (req: GetOspRequest) =>
    axios.post<OspFromServer>('/api/v1/product-search/union', req),
  getLetters: () =>
    axios.get<OspLettersResponse>('/api/v1/product-search/union/letter'),
  getLetterById: (id: string) =>
    axios.get<OspItemsResponseById>(
      `/api/v1/product-search/union/letter/${id}`,
    ),
};

async function getOspPage(
  productUnion: string,
  isOspInstructionPage = false,
): Promise<AbstractApiBody<OspFromServer, OspPageData>> {
  const apiResponse: AbstractApiBody<OspFromServer, OspPageData> = {
    sourceData: null,
    formattedData: null,
    errorMessage: null,
  };

  try {
    const {
      public: { theme },
    } = useRuntimeConfig();
    const currentTheme = theme as THEME;

    const { data } = await ospEndpoints.getPage({
      productUnion,
      linkType: ProductLinkType.ANALOGS,
      includeOutOfStock: true,
    });

    apiResponse.sourceData = data;

    const serverData = data.data;
    const page: OspPageData = {
      ...defaultOspPageData,
      title: serverData.name || '',
      images: serverData.images || [],
      certificates: serverData.certificates || [],
      productForm: serverData.productForms || [],
      latinName: serverData.url || '',
    };

    if (data?.metadata?.breadcrumbs?.length) {
      page.breadcrumbs = breadcrumbAdapter(
        data.metadata.breadcrumbs,
        isOspInstructionPage
          ? `${serverData?.name} инструкция`
          : serverData?.name,
      );
    }

    if (serverData.products) {
      const products = sortProduct(
        productCardAdapter.list(
          currentTheme,
          serverData.products,
          GtmTypesSectionNames.PRODUCT_FORM_FROM_OSP,
        ),
        false,
      );

      const prices = products.map((item) => item.price.value).filter(Boolean);

      page.products = products;
      page.minPrice = prices.length ? Math.min(...prices) : 0;
      page.maxPrice = prices.length ? Math.max(...prices) : 0;
    }

    if (serverData.attributes) {
      page.attributes = serverData.attributes
        .filter((item) => item.code && attributeSortOrder.includes(item.code))
        .sort((a, b) =>
          a.code && b.code
            ? attributeSortOrder.indexOf(a.code) -
              attributeSortOrder.indexOf(b.code)
            : 0,
        );
    }

    if (serverData.analogs?.items) {
      page.analogues = sortProduct(
        productCardAdapter.list(
          currentTheme,
          serverData.analogs.items,
          GtmTypesSectionNames.ANALOG_FROM_OSP,
        ),
      );
    }

    if (serverData.activeIngredients) {
      page.activeIngredients = serverData.activeIngredients.filter(
        (item) => item.name && item.url,
      ) as Array<Required<ProductActiveIngredientFromServer>>;
    }

    apiResponse.formattedData = page;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
    apiResponse.errorMessage = getErrorMessage('getOspPage', e);
  }

  return apiResponse;
}

async function getLetters(): Promise<OspLettersResponse | null> {
  let res: OspLettersResponse | null = null;

  try {
    const { data } = await ospEndpoints.getLetters();
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

async function getLetterById(id: string): Promise<OspItemsResponseById> {
  let res: OspItemsResponseById = [];

  try {
    const { data } = await ospEndpoints.getLetterById(id);
    res = data;
  } catch (e) {
    // :TODO Error Handler
    // eslint-disable-next-line
    serverLog(e, true);
  }

  return res;
}

function sortProduct(list: ProductCardData[], needSort = true) {
  const newList = list.map((item, index) => ({
    ...item,
    dataForAnalytics: item.dataForAnalytics
      ? {
          ...item.dataForAnalytics,
          positionInSection: index + 1,
        }
      : item.dataForAnalytics,
  }));

  if (needSort) {
    return newList.sort((a, b) => a.price.value - b.price.value);
  }

  return newList;
}
