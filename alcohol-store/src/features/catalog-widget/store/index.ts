import { defineStore } from 'pinia';
import type {
  LocationQuery,
  RouteLocationNormalizedLoaded,
  Router,
} from 'vue-router';
import { catalogWidgetApiStoreActions } from './actions/api.ts';
import type { ProductSearchDto } from '~/entities/product/model/server-model.ts';
import {
  AllowedCatalogWidgetQueryKey,
  type CatalogAttributeWithType,
  type CatalogSortPayload,
  type CategoryDto,
  type FacetDto,
  FacetDtoTypeEnum,
  type ProductCategoryResponse,
  type ResponseData,
  type SearchResponseProductSearchDto,
} from '~/entities/catalog/model';
import type { AbstractPagination } from '~/app/api';
import { NUM_PRODUCTS_PER_PAGE } from '~/shared/config';
import { getQueryValue } from '~/router';
import type {
  ClearedCatalogWidgetFacet,
  MobileFilterDetailPopup,
  MobileOptionsPopup,
  SetMobileFilterDetailPopup,
  SetMobileOptionsPopup,
  UpdatedCatalogWidgetFacet,
} from './model.ts';
import { catalogWidgetFacetStoreActions } from '~/features/catalog-widget/store/actions/facet.ts';
import type { BannerFromServer } from '~/entities/banner';
import { catalogWidgetBannerStoreActions } from '~/features/catalog-widget/store/actions/banner.ts';

export const useCatalogWidgetStore = defineStore('catalogWidget', () => {
  const isLoading = ref<boolean>(false);
  const products = ref<ProductSearchDto[]>([]);
  const facets = ref<FacetDto[]>([]);
  const categories = ref<CategoryDto[]>([]);
  const pagination = reactive<AbstractPagination>({
    currentPage: 1,
    totalPages: 1,
  });
  const sizePerPage = NUM_PRODUCTS_PER_PAGE;
  const checkboxDisplayLimit = 5;
  const selectedFacetsToDisplay = computed(() => {
    const selectedFacets: CatalogAttributeWithType[] = [];

    facets.value.forEach((facet) => {
      facet.attributes?.forEach((attribute, index) => {
        if (
          (facet.type === FacetDtoTypeEnum.Number &&
            priceSelectedByUser.value) ||
          attribute.values.some((v) => !!v.selected)
        ) {
          selectedFacets.push({ ...attribute, type: facet.type, index });
        }
      });
    });

    return selectedFacets;
  });
  const defaultSkeleton = { grid: 9, row: 8 };
  const postfixForNumAttribute = { min: 'min', max: 'max' };

  const isAppendProducts = ref<boolean>(false);

  const bannerState = reactive({
    configPositions: { default: { from: 8, to: 12, step: 12 }, cocktails: 14 },
    positions: [] as number[],
    cocktails: [] as BannerFromServer[],
    serverBanners: [] as BannerFromServer[],
    activeBanners: {} as { [key: number]: BannerFromServer },
    totalBannersShown: 0,
  });

  const showMobileFiltersPopup = ref<boolean>(false);
  const mobileFilterDetailPopup = ref<MobileFilterDetailPopup | null>(null);
  const mobileOptionsPopup = ref<MobileOptionsPopup | null>(null);
  const isProductsGridDisplay = ref<boolean>(false);
  const priceSelectedByUser = ref<boolean>(false); // Временный костыль до фикса сервера

  function setAppendProducts(val: boolean) {
    isAppendProducts.value = val;
  }

  function setStoreDataFromEndpointResponse(
    query: LocationQuery,
    response: SearchResponseProductSearchDto | ProductCategoryResponse,
    updateProducts = false,
  ) {
    if (!response.data) return;

    const searchResult =
      'result' in response.data && response.data.result
        ? response.data.result
        : null;
    const categoryData =
      'products' in response.data ? (response.data as ResponseData) : null;
    const responseProducts = searchResult
      ? searchResult.items
      : (categoryData?.products?.items ?? []);

    if (updateProducts) {
      products.value.push(...responseProducts);
    } else {
      products.value = responseProducts;
    }

    if (searchResult) {
      categories.value = [];
    } else if (categoryData) {
      categories.value = (categoryData.children ?? []).filter(
        (v) => v.name && v.url,
      ) as CategoryDto[];

      if (categories.value.length && categoryData.name && categoryData.url) {
        categories.value.unshift({
          name: categoryData.name,
          url: categoryData.url,
        });
      }
    }

    facets.value = response.data.facets || [];

    const totalPages = (searchResult || categoryData?.products)?.total;
    pagination.totalPages =
      totalPages && totalPages > 1 ? Math.ceil(totalPages / sizePerPage) : 1;
    pagination.currentPage = getQueryValue(
      'number',
      query[AllowedCatalogWidgetQueryKey.page],
    );

    setTemporaryCrutchForPrice(query);
  }

  function setTemporaryCrutchForPrice(query: LocationQuery) {
    priceSelectedByUser.value = 'price.min' in query || 'price.max' in query;
  }

  function updateActiveBanners(isAppend = false) {
    const { actives, positions } =
      catalogWidgetBannerStoreActions.getActiveBanners(
        bannerState.configPositions.default,
        products.value.length,
        bannerState.serverBanners,
        bannerState.totalBannersShown,
        isAppend ? bannerState.positions.length : 0,
      );

    bannerState.activeBanners = isAppend
      ? { ...bannerState.activeBanners, ...actives }
      : actives;
    bannerState.positions = isAppend
      ? [...bannerState.positions, ...positions]
      : positions;
    bannerState.totalBannersShown += positions.length;
  }

  function resetTotalBannersShown() {
    bannerState.totalBannersShown = 0;
  }

  function setShowMobileFilterPopup(show: boolean) {
    showMobileFiltersPopup.value = show;

    if (!show) {
      setShowMobileFilterDetailPopup({ show: false });
    }
  }

  function setShowMobileFilterDetailPopup(req: SetMobileFilterDetailPopup) {
    if (req.show && req.params) {
      setShowMobileFilterPopup(true);
      mobileFilterDetailPopup.value = req.params;
    } else {
      mobileFilterDetailPopup.value = null;
    }
  }

  function setMobileOptionsPopup(req: SetMobileOptionsPopup) {
    if (req.show && req.params) {
      mobileOptionsPopup.value = req.params;
    } else {
      mobileOptionsPopup.value = null;
    }
  }

  function updateSortFacet(router: Router, sortParams: CatalogSortPayload) {
    const query = { ...router.currentRoute.value.query };

    query[AllowedCatalogWidgetQueryKey.sort] = sortParams.sort;

    if (sortParams.desc !== undefined) {
      query[AllowedCatalogWidgetQueryKey.desc] = sortParams.desc.toString();
    } else if (query[AllowedCatalogWidgetQueryKey.desc]) {
      delete query[AllowedCatalogWidgetQueryKey.desc];
    }

    return router.replace({ query });
  }

  function updatePaginationViaRedirect(router: Router, newPage: number) {
    const query = { ...router.currentRoute.value.query };

    query[AllowedCatalogWidgetQueryKey.page] = newPage.toString();

    return router.replace({ query });
  }

  function resetAllSelectedFacets(router: Router) {
    const query = { ...router.currentRoute.value.query };
    const text = query[AllowedCatalogWidgetQueryKey.text];

    return router.replace({ query: text ? { text } : {} });
  }

  function clearSelectedFacet(
    router: Router,
    clearedFacet: ClearedCatalogWidgetFacet,
  ) {
    if (clearedFacet.type === FacetDtoTypeEnum.String) {
      const facet = facets.value.find(
        (v) => v.type === FacetDtoTypeEnum.String,
      );
      const values = facet?.attributes?.[clearedFacet.attributeIndex]?.values;

      if (values?.length) {
        if (clearedFacet.nameValue) {
          const value = values.find((v) => v.name === clearedFacet.nameValue);

          if (value) {
            value.selected = false;
          }
        } else {
          values.forEach((value) => {
            value.selected = false;
          });
        }
      }
    }

    return catalogWidgetFacetStoreActions.clearFacetViaClientRedirect(
      router,
      clearedFacet,
    );
  }

  function updateFacet(
    router: Router,
    updatedFacet: UpdatedCatalogWidgetFacet,
  ) {
    if (updatedFacet.type === FacetDtoTypeEnum.String) {
      const { index } = updatedFacet;
      const facet = facets.value.find(
        (v) => v.type === FacetDtoTypeEnum.String,
      );
      const value = facet?.attributes?.[index.attribute]?.values?.[index.value];

      if (value) {
        value.selected = updatedFacet.checked;
      }
    }

    return catalogWidgetFacetStoreActions.updateFacetViaClientRedirect(
      router,
      updatedFacet,
    );
  }

  function fetchCatalog(route: RouteLocationNormalizedLoaded) {
    return catalogWidgetApiStoreActions.fetchCatalog(route, sizePerPage);
  }

  return {
    fetchCatalog,
    validateQueryWithFacets:
      catalogWidgetApiStoreActions.validateQueryWithFacets,
    setStoreDataFromEndpointResponse,
    updateFacet,
    clearSelectedFacet,
    updatePaginationViaRedirect,
    updateSortFacet,
    resetAllSelectedFacets,
    setShowMobileFilterPopup,
    setShowMobileFilterDetailPopup,
    setMobileOptionsPopup,
    isLoading,
    facets,
    products,
    checkboxDisplayLimit,
    pagination,
    categories,
    selectedFacetsToDisplay,
    postfixForNumAttribute,
    showMobileFiltersPopup,
    mobileFilterDetailPopup,
    mobileOptionsPopup,
    isProductsGridDisplay,
    defaultSkeleton,
    isAppendProducts,
    setAppendProducts,
    updateActiveBanners,
    resetTotalBannersShown,
    bannerState,
    cocktailBannerPosition: bannerState.configPositions.cocktails,
  };
});
