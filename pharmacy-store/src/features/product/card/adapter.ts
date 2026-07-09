import { THEME } from '@/shared/lib/theme';
import {
  GetPriceParams,
  ProductCardData,
  ProductCardDeliveryType,
  ProductCardPrice,
} from './model.ts';
import { getDefaultValueUtility } from '@/shared/lib/default-value.ts';
import { RECIPE_LABEL_CODE } from '@/shared/config';
import {
  ProductAttributeId,
  ProductExpirationDateType,
  ProductPriceDto,
  ProductSearchDto,
  ProductStockType,
  ProductStockTypeObject,
} from '@/entities/product';
import { GtmTypesSectionNames } from '@/features/analytics/gtm';

export const productCardAdapter = {
  list: (
    theme: THEME,
    products?: ProductSearchDto[],
    sectionName?: string | GtmTypesSectionNames,
  ): ProductCardData[] =>
    getDefaultValueUtility.arr(
      products?.map((product, index) => {
        const transformedProduct = transformProduct(product, theme);

        const manufacturer =
          product.attributes?.find(
            (attribute) => attribute.code === ProductAttributeId.MANUFACTURER,
          )?.value || '';

        return {
          ...transformedProduct,
          dataForAnalytics: {
            manufacturer,
            productExtId: transformedProduct.extId || '',
            productName: transformedProduct.title,
            discount: transformedProduct.price.discount.byNum,
            sectionName: sectionName || '',
            positionInSection: index + 1,
            defaultPrice: transformedProduct.price.value,
          },
        };
      }),
    ),
  self: transformProduct,
  price: getPrice,
};

export function transformProduct(
  serverProduct: ProductSearchDto,
  theme: THEME,
): ProductCardData {
  const { num, str, arr } = getDefaultValueUtility;
  const labels = serverProduct.labels || [];
  const price = getPrice(serverProduct);

  let description = arr(
    serverProduct.attributes?.map((attribute) => ({
      name: str(attribute.name),
      value: str(attribute.value),
      url: str(attribute.url),
      code: str(attribute.code),
    })),
  );

  // для темы 366 по другому формируем атрибуты
  if (theme === THEME.THIRTY_SIX_SIX) {
    const country = serverProduct.attributes?.find(
      (attr) => attr.code === ProductAttributeId.MANUFACTURER_COUNTRY,
    );
    const manufacturer = serverProduct.attributes?.find(
      (attr) => attr.code === ProductAttributeId.MANUFACTURER,
    );

    const filteredAttributes = (serverProduct.attributes || []).filter(
      (attr) =>
        ![
          ProductAttributeId.MANUFACTURER,
          ProductAttributeId.MANUFACTURER_COUNTRY,
        ].includes(attr.code as ProductAttributeId),
    );

    if (manufacturer && country) {
      description = [];
      description.push(
        {
          name: str(manufacturer.name),
          value: `${str(manufacturer.value)}, ${str(country.value)}`,
          code: str(manufacturer.code),
          url: '',
        },
        ...arr(
          filteredAttributes.map((attribute) => ({
            name: str(attribute.name),
            value: str(attribute.value),
            url: str(attribute.url),
            code: str(attribute.code),
          })),
        ),
      );
    }
  }

  const hasInStock = Boolean(
    serverProduct.stocks?.find((stockType) => price.type === stockType),
  );

  return {
    ...getThemeProps(serverProduct, theme),
    id: serverProduct.id,
    link: serverProduct.url,
    chips: labels
      .filter((item) => !!item && item.code !== RECIPE_LABEL_CODE)
      .sort((a, b) => (a.priority || 0) - (b.priority || 0)),
    recipeChip: labels.find((item) => item.code === RECIPE_LABEL_CODE),
    deliveryAvailable:
      serverProduct.additionalProperties?.deliveryAvailable || false,
    poster: serverProduct.mainImage || serverProduct?.media?.mainImage,
    title: serverProduct.name || serverProduct.shortName || '',
    description,
    price: {
      type: price.type,
      hasInStock,
      value: price.value,
      discount: {
        byNum: price.discount.byNum,
        byPercent: price.discount.byPercent,
      },
    },
    purchaseProps: {
      bonus: num(serverProduct.bonuses),
      isQuickPurchaseAllowed: theme === THEME.GZ,
    },
    unionProduct: serverProduct.unionProduct || null,
    extId: serverProduct.extId,
    pickupStoresCount: serverProduct?.pickupStoresCount || 0,
    shipToStoresCount: serverProduct.shipToStoresCount || 0,
    additionalProperties: serverProduct.additionalProperties,
    aiSummary: serverProduct.aiSummary,
  };
}

function getPrice(
  serverProduct: ProductSearchDto | GetPriceParams,
): ProductCardPrice {
  const selectedPrice: ProductCardPrice = {
    value: 0,
    discount: { byNum: 0, byPercent: 0 },
  };
  let currentPrice: ProductPriceDto | null | undefined = null;
  let stocks = (serverProduct as ProductSearchDto).stocks || [];

  // пришлось остатки переделать - бывает что прилетает массив объектов
  // например на странице корзины у ГЗ в блоке рекомендуемых товаров
  if (
    stocks.length &&
    stocks[0] &&
    (stocks[0] as ProductStockTypeObject)?.type
  ) {
    stocks = stocks
      .map((st) => (st as ProductStockTypeObject).type)
      .filter(Boolean) as ProductStockType[];
  }

  // есть массив цен найдем ту которая есть в остатках
  if ((serverProduct as ProductSearchDto).prices) {
    const priceList = (serverProduct as ProductSearchDto)?.prices || [];

    // найдем customer цену
    currentPrice = priceList.find(
      (price) => price.type === ProductExpirationDateType.CUSTOMER,
    );

    // customer цены нету в остатках
    if (currentPrice?.type && !stocks.includes(currentPrice.type)) {
      currentPrice = null;
    }

    // поищем другую цену ОСГ максимальную
    if (!currentPrice && stocks.length && stocks[0]) {
      const sortedPriceList = priceList.sort((a, b) => b.price - a.price);

      currentPrice = sortedPriceList.find((price) =>
        stocks.includes(price.type),
      );
    }
  }

  // так не на нашли currentPrice - попробуем взять из старого формата апи
  if (!currentPrice) {
    currentPrice = serverProduct.price;
  }

  if (currentPrice) {
    selectedPrice.value = currentPrice.price;
    selectedPrice.type = currentPrice.type;

    if (
      'priceNoDiscount' in currentPrice &&
      currentPrice.priceNoDiscount &&
      currentPrice.priceNoDiscount !== currentPrice.price
    ) {
      selectedPrice.discount.byNum = currentPrice.priceNoDiscount;
    }

    if (
      'priceNoDiscount' in currentPrice &&
      currentPrice.priceNoDiscount &&
      currentPrice.price
    ) {
      selectedPrice.discount.byPercent = calcPercent(
        currentPrice.priceNoDiscount,
        currentPrice.price,
      );
    }
  }

  return selectedPrice;
}

export function calcPercent(priceNoDiscount: number, price: number) {
  const percent = (price * 100) / priceNoDiscount;
  return Math.round(100 - percent);
}

function getThemeProps(
  serverProduct: ProductSearchDto,
  theme: THEME,
): Pick<ProductCardData, 'themeProps'> {
  const props: Pick<ProductCardData, 'themeProps'> = { themeProps: {} };
  let cheapestPrice = 0;

  switch (theme) {
    case THEME.GZ:
      if ((serverProduct.prices?.length || 0) > 1) {
        const discount = serverProduct.prices?.reduce(
          (min: ProductPriceDto, item: ProductPriceDto) =>
            item.price < min.price &&
            item.active &&
            item.price !== serverProduct.price?.price
              ? min
              : item,
        );

        if (discount) {
          cheapestPrice = discount.price;
        }
      }

      props.themeProps = {
        [THEME.GZ]: {
          deliveryType: ProductCardDeliveryType.HOME,
          cheapestPrice,
        },
      };
      break;
    default:
      props.themeProps = null;
      break;
  }

  return props;
}
