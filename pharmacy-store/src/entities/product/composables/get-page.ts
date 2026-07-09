import {
  AbstractProductDto,
  AttributeDto,
  attributeKeysByGroup,
  BreadcrumbFromServer,
  defaultProductPage,
  FileDto,
  GetProductByIdDataResponse,
  GetProductByIdResponse,
  MediaDto,
  ProductAttributeId,
  ProductDto,
  ProductExpirationDateType,
  ProductIdOptionItem,
  ProductIdOptions,
  ProductIdPageAttribute,
  ProductIdPageAttributeItem,
  ProductIdPageData,
  ProductPageType,
  ProductPriceDto,
  ProductSeoFacet,
  UsefulInfoSectionProduct,
} from '../model';
import { breadcrumbAdapter } from '@/entities/breadcrumb';
import { deliveryLabel, RECIPE_LABEL_CODE, recipeLabel } from '@/shared/config';
import { OrderItemType } from '@/entities/checkout';
import { THEME } from '@/shared/lib/theme';
import { routerPathContext } from '@/router';

interface GetProductPrice {
  allowedPrices: ProductPriceDto[];
  selectedPrice: ProductPriceDto | null;
}

export function getProductPageAdapter(
  routerManager: ReturnType<typeof routerPathContext>,
  serverData: GetProductByIdResponse,
  theme: THEME,
): ProductIdPageData {
  const { result } = serverData?.data || {};
  const productCode = result?.url;
  const title = result?.name || '';
  const productPrice = getPrice(serverData?.data, productCode);
  const labels = result?.labels || [];

  // добавим лейбл - доставляем
  if (result?.additionalProperties?.deliveryAvailable) {
    labels.unshift(deliveryLabel);
  }

  // добавим лейбл - по рецепту
  if (
    result?.additionalProperties?.prescription ||
    labels.find((item) => item.code === RECIPE_LABEL_CODE)
  ) {
    labels.unshift(recipeLabel);
  }

  let ospBreadcrumb: BreadcrumbFromServer | null = null;

  const breadcrumbs = serverData?.metadata?.breadcrumbs || [];

  if (breadcrumbs.length) {
    const last = breadcrumbs[breadcrumbs.length - 1];

    if (last && last.type === ProductPageType.PRODUCT_UNION) {
      ospBreadcrumb = last;
    }
  }

  const products = result?.products?.map(({ count, product }) => {
    const data = {
      result: {
        ...product,
      },
    };

    const formmatedProduct = getProductPageAdapter(
      routerManager,
      {
        data,
      } as unknown as GetProductByIdResponse,
      theme,
    );

    return {
      count,
      product: formmatedProduct,
    };
  });

  const type = serverData?.data?.result?.additionalProperties?.bundle
    ? OrderItemType.BUNDLE
    : OrderItemType.PRODUCT;

  return {
    ...defaultProductPage,
    title,
    available: Boolean(result?.available ?? true),
    shortTitle: getShortTitle(title),
    url: productCode,
    id: result?.id || '',
    breadcrumbs: breadcrumbAdapter(breadcrumbs),
    productOptions: getAbstractProductsV2(
      serverData?.data?.abstractProduct,
      productCode,
    ),
    ospBreadcrumb,
    ospUrl: serverData?.data?.abstractProduct?.url || '',
    attributes: getAttributes(routerManager, serverData?.data || null, theme),
    gallery: getGallery(result?.media),
    chips: labels.filter((item) => item.code !== RECIPE_LABEL_CODE) || [],
    recipeChip: labels.find((item) => item.code === RECIPE_LABEL_CODE) || null,
    deliveryAvailable: result?.additionalProperties?.deliveryAvailable || false,
    description: result?.pageInfo || result?.description || '',
    certificates: result?.media?.certificates || [],
    stock: result?.stock?.storesQty || 0,
    stocks: result?.stocks || [],
    allowedPrices: productPrice.allowedPrices,
    selectedPrice: productPrice.selectedPrice,
    usefulInfo: getUsefulInfo(serverData?.data),
    activeIngredient:
      serverData?.data?.activeIngredient || defaultProductPage.activeIngredient,
    seoFacets: getSeoFacets(result),
    code: result?.code || '',
    extId: result?.extId || '',
    barcodes: result?.barcodes || [],
    bonuses: result?.bonuses || 0,
    products,
    stores: serverData?.data?.result?.stores || null,
    aiSummary: serverData?.data?.result?.aiSummary,
    seoDescription: serverData?.data?.result?.seoDescription,
    seoTitle: serverData?.data?.result?.seoTitle,
    type,
  } satisfies ProductIdPageData;
}

function getSeoFacets(serverData?: ProductDto): ProductSeoFacet[] {
  if (!serverData?.seoFacets?.length || !serverData?.category?.url) return [];

  const groupedData = serverData.seoFacets.reduce(
    (acc: Record<ProductAttributeId | string, ProductSeoFacet>, item) => {
      if (item.code === 'prescription') {
        item.name = 'Отпуск по рецепту';
        item.value =
          item.value === 'нет' ? 'Отпуск без рецепта' : 'Отпуск по рецепту';
      }

      if (!acc[item.code]) {
        acc[item.code] = { code: item.code, name: item.name, values: [] };
      }

      acc[item.code].values.push({
        name: item.value,
        route: {
          url: serverData.category?.url || '',
          seo: item.seoFacet,
        },
      });

      return acc;
    },
    {},
  );

  return Object.values(groupedData);
}

function getShortTitle(title: string): string {
  const arr = title.split(' ');
  let text = '';

  if (arr && arr[0]) {
    text += arr[0];
  }

  return text;
}

function getUsefulInfo(
  serverData?: GetProductByIdDataResponse,
): UsefulInfoSectionProduct {
  const usefulInfo = { ...defaultProductPage.usefulInfo };

  if (serverData?.unionProductInfo) {
    usefulInfo.releaseForm = serverData.unionProductInfo;
  }
  if (serverData?.activeIngredientInfo) {
    usefulInfo.activeIngredient = serverData.activeIngredientInfo;
  }

  return usefulInfo;
}

function getPrice(
  serverData?: GetProductByIdDataResponse,
  productCode?: string,
): GetProductPrice {
  const price: GetProductPrice = {
    allowedPrices: [],
    selectedPrice: null,
  };

  const currentPrice = serverData?.result?.price;
  const otherPrices = serverData?.result?.prices || [];
  if (currentPrice || otherPrices.length) {
    const activePrices = otherPrices.filter((item) => item.active);
    const customerPrice = currentPrice?.active
      ? currentPrice
      : activePrices.find(
          (item) => item.type === ProductExpirationDateType.CUSTOMER,
        );

    if (activePrices.length || customerPrice) {
      price.allowedPrices.push(...activePrices);
      price.selectedPrice = customerPrice || otherPrices[0];
    }
  }

  const { allowedPrices } = price;
  const stocks = serverData?.result?.stocks || [];

  price.allowedPrices = allowedPrices
    .sort(
      (a, b) =>
        (a.type === ProductExpirationDateType.CUSTOMER ? -1 : 1) -
        (b.type === ProductExpirationDateType.CUSTOMER ? -1 : 1),
    )
    .map((item) => {
      // @ts-ignore
      const stock = stocks.find((stock) => stock.type === item.type);

      return stock?.storesQty ? item : null;
    })
    .filter((offer) => Boolean(offer)) as ProductPriceDto[];

  const customerPrice = price.allowedPrices.find(
    (item) => item.type === ProductExpirationDateType.CUSTOMER,
  );

  price.selectedPrice = customerPrice || price.allowedPrices[0];

  return price;
}

function getAttributes(
  routerManager: ReturnType<typeof routerPathContext>,
  serverData: GetProductByIdDataResponse | null,
  theme: THEME,
): ProductIdPageAttribute {
  const currentTheme = theme as THEME;
  const allowedAttribute = Object.values(ProductAttributeId);
  const serverAttributes: AttributeDto[] = serverData?.result?.attributes || [];

  const attributes = serverAttributes.reduce(
    (prev: ProductIdPageAttribute, item) => {
      if (
        item.code &&
        item.value &&
        item.name &&
        allowedAttribute.includes(item.code as ProductAttributeId)
      ) {
        const id = item.code as ProductAttributeId;
        const productAttribute: ProductIdPageAttributeItem = {
          code: id,
          label: item.name,
          value: item.value,
        };

        if (attributeKeysByGroup[currentTheme].specification.includes(id)) {
          prev.groups.specification.push(productAttribute);
        }
        if (attributeKeysByGroup[currentTheme].instruction.includes(id)) {
          prev.groups.instruction.push(productAttribute);
        }
        if (attributeKeysByGroup[currentTheme].warnings.includes(id)) {
          prev.groups.warnings.push(productAttribute);
        }
        if (attributeKeysByGroup[currentTheme].main.includes(id)) {
          if (
            id === ProductAttributeId.ACTIVE_SUBSTANCE &&
            serverData?.activeIngredient?.url
          ) {
            productAttribute.link = routerManager.mnnCatalog({
              id: serverData.activeIngredient.url,
            });
          }

          if (id === ProductAttributeId.MANUFACTURER) {
            productAttribute.link = routerManager.manufacturerCatalog({
              id: String(item.url),
            });
          }

          prev.groups.main.push({
            ...productAttribute,
            order: attributeKeysByGroup[currentTheme].main.indexOf(id),
          });
        }

        prev.all[id] = productAttribute;
      }

      return prev;
    },
    {
      groups: { specification: [], instruction: [], main: [], warnings: [] },
      all: {},
    },
  );

  attributes.groups.main.sort((a, b) => {
    const orderA = a.order ?? 0;
    const orderB = b.order ?? 0;

    return orderA - orderB;
  });
  const specificationOrders = attributeKeysByGroup[currentTheme].specification;

  attributes.groups.specification.sort((a, b) => {
    const indexA = specificationOrders.indexOf(a.code);
    const indexB = specificationOrders.indexOf(b.code);

    if (indexA === -1 && indexB === -1) return 0;
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;

    return indexA - indexB;
  });

  if (currentTheme === THEME.GZ) {
    const attributesToModify = [
      ProductAttributeId.MAX_TEMPERATURE,
      ProductAttributeId.STORAGE,
    ];
    attributes.groups.specification = attributes.groups.specification.map(
      (attr: ProductIdPageAttributeItem) => {
        if (attributesToModify.includes(attr.code)) {
          switch (attr.code) {
            case ProductAttributeId.MAX_TEMPERATURE:
              attr.value = `${Number(attr.value)}°С`;
              break;
            case ProductAttributeId.STORAGE:
              attr.value = attr.value.replace(/<(.|\n)*?>/g, '');
              break;
            default:
              break;
          }
        }
        return attr;
      },
    );

    attributes.groups.specification = [
      ...attributes.groups.specification.slice(
        0,
        attributes.groups.specification.length - 1,
      ),
      {
        code: ProductAttributeId.BARCODES,
        label: 'Штрихкоды',
        value: serverData?.result?.barcodes?.join(', ') || '',
      },
      attributes.groups.specification[
        attributes.groups.specification.length - 1
      ],
    ];
  }

  return attributes;
}

function getGallery(media?: MediaDto): FileDto[] {
  const gallery: FileDto[] = [];

  if (media) {
    if (media.mainImage) {
      gallery.push(media.mainImage);
    }
    if (media.additionalContent?.length) {
      media.additionalContent?.forEach((img) => {
        gallery.push(img);
      });
    }
  }

  return gallery;
}

function getAbstractProductsV2(
  abstractProduct?: AbstractProductDto | null,
  productCode?: string, // renni-tabl-zhev-s-mjatnym-vkusom-b-sakhara-n48-38540
): ProductIdOptions[] {
  if (!abstractProduct || !abstractProduct.productsByAttributesV2) return [];

  const attrs = abstractProduct.productsByAttributesV2;

  const result: ProductIdOptions[] = [];

  attrs.forEach((attr) => {
    const sectionName = attr.name;
    const optionList: ProductIdOptionItem[] = [];

    (attr.values || []).forEach((item) => {
      const { product } = item;

      if (product) {
        optionList.push({
          name: item.name,
          active: product.current,
          disabled: !product.url,
          id: product.url,
        });
      }
    });

    if (optionList.length) {
      result.push({
        sectionName,
        optionList,
      });
    }
  });

  return result;
}

// function getAbstractProducts(
//   abstractProduct?: AbstractProductDto | null,
//   productCode?: string,
// ): ProductIdOptions[] {
//   if (!abstractProduct || !abstractProduct.productsByAttributes) return [];
//
//   console.log('productCode', productCode);
//
//   const attrs = abstractProduct.productsByAttributes;
//
//   return Object.keys(attrs).map((sectionName) => {
//     let optionList: ProductIdOptionItem[] = [];
//
//     if (attrs && sectionName in attrs && attrs[sectionName]) {
//       let hasEmptyAttribute = false;
//
//       optionList = Object.keys(attrs[sectionName]).reduce(
//         (prev: ProductIdOptionItem[], key) => {
//           const list = attrs[sectionName][key];
//
//           if (list && list.length) {
//             const listIds = list.filter((item) => item !== productCode);
//             const currentId = listIds.length && listIds[0] ? listIds[0] : '';
//             const currentOption: ProductIdOptionItem = {
//               name: key || ABSTRACT_ATTRIBUTE_NAME_NOT_FOUND,
//               active: productCode ? list.includes(productCode) : false,
//               disabled: !key,
//             };
//
//             if (currentId) {
//               currentOption.id = currentId;
//             }
//
//             if (currentOption.name === ABSTRACT_ATTRIBUTE_NAME_NOT_FOUND) {
//               if (!hasEmptyAttribute) {
//                 hasEmptyAttribute = true;
//
//                 prev.push(currentOption);
//               } else if (currentOption.active) {
//                 const indexEmptyAttribute = prev.findIndex(
//                   (item) => item.name === ABSTRACT_ATTRIBUTE_NAME_NOT_FOUND,
//                 );
//
//                 if (indexEmptyAttribute > -1) {
//                   prev.splice(indexEmptyAttribute, 1, currentOption);
//                 }
//               }
//             } else {
//               prev.push(currentOption);
//             }
//           }
//
//           return prev;
//         },
//         [],
//       );
//     }
//
//     return {
//       sectionName,
//       optionList,
//     };
//   });
// }
