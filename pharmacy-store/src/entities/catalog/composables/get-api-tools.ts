import { AbstractPagination } from '@/app/api';
import {
  AbstractResponseFromServer,
  BreadcrumbFromServer,
} from '@/entities/product';
import {
  AlphabetCatalogPageRequest,
  AlphabetCatalogPageResponse,
  AttributeDto,
  BasePageResponseProductSearchDto,
  CatalogPageData,
  CatalogPageRequest,
  CatalogPageResponse,
  CatalogSortParams,
  defaultCatalogPage,
  FACET_SORT,
  FacetResponse,
  SearchResponseProductSearchDto,
  SORT_TYPE,
  sortDictionary,
} from '@/entities/catalog';
import { productCardAdapter, ProductCardData } from '@/features/product/card';
import { CatalogFilterType } from '@/features/catalog/filter-item';
import { THEME } from '@/shared/lib/theme';
import { FormSelectOption } from '@/shared/ui/form/select';
import { breadcrumbAdapter } from '@/entities/breadcrumb';
import { GtmTypesSectionNames } from '@/features/analytics/gtm';

export function getDefaultCatalogPageData(
  theme: THEME,
  req: CatalogPageRequest,
  serverData: CatalogPageResponse,
  isSearchPage: boolean,
): CatalogPageData {
  const server = serverData?.data;
  const product = (() => {
    let result: BasePageResponseProductSearchDto = {
      items: [],
      total: 0,
    };

    if (server) {
      if ('result' in server && server.result) {
        result = server.result;
      } else if ('products' in server && server.products) {
        result = server.products;
      }
    }

    return result;
  })();

  const totalProducts = product.total || 0;
  const sectionName = (() => {
    const type = isSearchPage
      ? GtmTypesSectionNames.SEARCH
      : GtmTypesSectionNames.CATALOG;
    const name = server && 'name' in server && server.name ? server.name : '';

    return isSearchPage ? type : `${type}/${name}`;
  })();

  let products: ProductCardData[] = [];

  try {
    products = productCardAdapter
      .list(theme, product?.items, sectionName)
      .map((product) =>
        req.page > 1 && product.dataForAnalytics
          ? {
              ...product,
              dataForAnalytics: {
                ...product.dataForAnalytics,
                positionInSection:
                  (product.dataForAnalytics?.positionInSection || 0) +
                  (req.page - 1) * req.size,
              },
            }
          : product,
      );
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
  }

  return {
    ...defaultCatalogPage,
    products,
    filters: facetAdapter(server?.facets as FacetResponse[] | undefined),
    sort: getSort(req),
    pagination: getPagination(totalProducts, req),
    totalProducts,
    redirect: (serverData as SearchResponseProductSearchDto).redirect || '',
    initialQuery:
      (serverData as SearchResponseProductSearchDto).initialQuery || '',
    fixedQuery: (serverData as SearchResponseProductSearchDto).fixedQuery || '',
  } satisfies CatalogPageData;
}

export function getAlphabetCatalogPageData(
  theme: THEME,
  req: AlphabetCatalogPageRequest,
  serverData: AlphabetCatalogPageResponse,
): CatalogPageData {
  const server = serverData?.data;

  return {
    ...getDefaultCatalogPageData(theme, req, serverData, false),
    title: server?.name || '',
    breadcrumbs: getBreadcrumbs(serverData, server?.name),
    certificates: server?.certificates || [],
    attributes: server?.attributes || [],
  } satisfies CatalogPageData;
}

export function getBreadcrumbs(
  serverData?: AbstractResponseFromServer,
  pageName?: string,
): BreadcrumbFromServer[] {
  return breadcrumbAdapter(serverData?.metadata?.breadcrumbs || [], pageName);
}

function getPagination(
  total?: number,
  req: CatalogPageRequest = { page: 1, size: 100 },
): AbstractPagination {
  return {
    currentPage: req.page,
    totalPages: total && total > 1 ? Math.ceil(total / req.size) : 1,
  };
}

function getSort(req: CatalogPageRequest): CatalogSortParams {
  const options: FormSelectOption[] = [
    {
      label: sortDictionary[SORT_TYPE.TOP],
      value: SORT_TYPE.TOP,
    },
    {
      label: sortDictionary[SORT_TYPE.NAME],
      value: SORT_TYPE.NAME,
    },
    {
      label: sortDictionary[SORT_TYPE.PRICE_UP],
      value: SORT_TYPE.PRICE_UP,
    },
    {
      label: sortDictionary[SORT_TYPE.PRICE_DOWN],
      value: SORT_TYPE.PRICE_DOWN,
    },
  ];
  const foundOption = options.find((item) => getSortTypeForSearch(req, item));

  return {
    value: foundOption ? foundOption.value : options[0].value,
    options,
  };
}

function getSortTypeForSearch(
  req: CatalogPageRequest,
  option: FormSelectOption,
) {
  let condition = option.value === SORT_TYPE.TOP;

  if (req.sort === FACET_SORT.PRICE) {
    condition = req.desc
      ? option.value === SORT_TYPE.PRICE_DOWN
      : option.value === SORT_TYPE.PRICE_UP;
  } else if (req.sort === FACET_SORT.NAME) {
    condition = option.value === SORT_TYPE.NAME;
  }

  return condition;
}

function facetAdapter(facets?: FacetResponse[]): CatalogFilterType[] {
  return (facets || []).reduce(
    (prev: CatalogFilterType[], facet: FacetResponse) => {
      if (facet.attributes?.length) {
        if (facet.type === 'NUMBER') {
          facet.attributes
            .filter((attribute) => attribute.code && attribute.name)
            .forEach((attribute) => {
              prev.push({
                id: attribute.code || '',
                type: 'range',
                name: attribute.name || '',
                sum: {
                  placeholderTo: attribute.min.toString(),
                  placeholderFrom: attribute.max.toString(),
                  valueFrom: attribute.min,
                  valueTo: attribute.max,
                  min: attribute.min,
                  max: attribute.max,
                  selected: false,
                },
              });
            });
        } else {
          facet.attributes
            .filter(
              (attribute) =>
                attribute.code &&
                attribute.name &&
                (attribute.values.length > 1 ||
                  attribute.values.some((elem) => elem.selected)),
            )
            .forEach((attribute) => {
              prev.push(getFacetItemWithCheckboxType(attribute));
            });
        }
      }
      return prev;
    },
    [],
  );
}

function getFacetItemWithCheckboxType(attribute: AttributeDto) {
  return {
    id: attribute.code || '',
    type: 'checkbox',
    name: attribute.name || '',
    items: (attribute.values || []).map((item, index) => ({
      id: index,
      name: item.name || '',
      count: item.amount || 0,
      seoFacet: item.seoFacet,
    })),
    // попросили убрать сортировку
    // items: getSortedFacets(
    //   attribute.code,
    //   (attribute.values || []).map((item, index) => ({
    //     id: index,
    //     name: item.name || '',
    //     count: item.amount || 0,
    //     seoFacet: item.seoFacet,
    //   })),
    // ),
  };
}

// function getSortedFacets(
//   attributeCode: ProductAttributeId | string,
//   items?: CatalogFilterItemType[],
// ) {
//   return attributesForAlphabeticalSorting.includes(
//     attributeCode as ProductAttributeId,
//   )
//     ? items?.sort((a, b) => a.name.localeCompare(b.name))
//     : items?.sort((a, b) => Number(b.count) - Number(a.count));
// }
