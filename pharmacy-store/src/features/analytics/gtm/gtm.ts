import { ref } from 'vue';
import {
  CheckoutShippingGroup,
  ServerCheckoutOrder,
} from '@/entities/checkout';
import {
  ProductAttributeId,
  ProductExpirationDate,
  ProductExpirationDateType,
  ProductIdPageData,
} from '@/entities/product';
import {
  GtMEventEcommerce,
  GtmEventForCart,
  GtmEventLoginType,
  GtmEventPurchase,
  GtmPromoViewType,
  GtmTypesSectionNames,
} from './model.ts';
import { CartItemDto } from '@/entities/cart';
import { ProductCardData } from '@/features/product/card';
import { BannerFromServer } from '@/entities/banner';
import { ImageFormatFromServer } from '@/app/api';
import { IOrder } from '@/entities/orders/model';
import { ProductOffer } from '@/pages/product-id/model';

function useGtmEvents() {
  const queue = ref<Array<Record<string, any>>>([]);
  const isPageViewSended = ref(false);

  function resetIsPageViewSended() {
    isPageViewSended.value = false;
  }

  function emitEvent(data: Record<string, any>) {
    if (process.server) {
      return;
    }

    if (!isPageViewSended.value) {
      queue.value.push(data);
      return;
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(data);
  }

  function emitEventLogin(loginType: GtmEventLoginType) {
    // eslint-disable-next-line
    console.log('gtm emit login', loginType);
    emitEvent({
      event: 'eventLogin',
      loginType,
    });
  }

  function emitChangePage(
    pageURL: string,
    pagePath: string,
    pageParams: string,
    pageTitle: string,
    pageRefererURL: string,
  ) {
    isPageViewSended.value = true;

    emitEvent({
      event: 'Pageview',
      pageURL,
      pagePath,
      pageParams,
      pageTitle,
      pageRefererURL,
    });

    // все что в очереди - до отправим
    if (queue.value.length) {
      queue.value.forEach((data) => {
        emitEvent(data);
      });

      queue.value = [];
    }
  }

  function emitEcommerceEvent({ actionType, actionData }: GtMEventEcommerce) {
    emitEvent({
      event: actionType,
      ecommerce: {
        currencyCode: 'RUB',
        [actionType]: actionData,
      },
    });
  }

  function sendEventImpressionList(products: ProductCardData[]) {
    if (!products.length) return;

    emitEcommerceEvent({
      actionType: 'impressions',
      actionData: products.map(({ dataForAnalytics, ...product }) => ({
        id: dataForAnalytics?.productExtId || '',
        name: dataForAnalytics?.productName || '',
        price: product.price.value,
        brand: dataForAnalytics?.manufacturer || '',
        coupon: dataForAnalytics?.couponCode || '',
        discount: dataForAnalytics?.discount || 0,
        list: dataForAnalytics?.sectionName || '',
        position: dataForAnalytics?.positionInSection || 0,
      })),
    });
  }

  function sendEventImpression({
    dataForAnalytics,
    ...product
  }: ProductCardData) {
    if (!dataForAnalytics) return;

    emitEcommerceEvent({
      actionType: 'impressions',
      actionData: [
        {
          id: dataForAnalytics.productExtId,
          name: dataForAnalytics.productName,
          price: product.price.value,
          brand: dataForAnalytics.manufacturer,
          coupon: dataForAnalytics.couponCode || '',
          discount: dataForAnalytics.discount,
          list: dataForAnalytics.sectionName,
          position: dataForAnalytics.positionInSection,
        },
      ],
    });
  }

  function sendEventPromoClick(banner: BannerFromServer, position: number) {
    emitEcommerceEvent({
      actionType: 'promoClick',
      actionData: getPromotionForEvent(banner, position),
    });
  }

  function sendEventPromoViewList(list: GtmPromoViewType[]) {
    emitEcommerceEvent({
      actionType: 'promoView',
      actionData: {
        promotions: list,
      },
    });
  }

  function sendEventPromoView(banner: BannerFromServer, position: number) {
    emitEcommerceEvent({
      actionType: 'promoView',
      actionData: getPromotionForEvent(banner, position),
    });
  }

  function getPromotionForEvent(banner: BannerFromServer, position: number) {
    const link =
      banner.desktopBannerUrl.links ||
      banner.mobileBannerUrl.links ||
      banner.tabletBannerUrl.links ||
      {};
    const creative =
      link[ImageFormatFromServer.L] ||
      link[ImageFormatFromServer.ORIGINAL] ||
      '';

    return {
      promotions: [
        {
          id: banner.id,
          name: banner.name,
          creative,
          creative_slot: banner.slots[0] || '',
          position: position + 1,
        },
      ],
    };
  }

  function sendEventAddToWishlist(dataForAnalytics: GtmEventForCart) {
    if (!dataForAnalytics) return;

    emitEcommerceEvent({
      actionType: 'add_to_wishlist',
      actionData: {
        products: [
          {
            id: dataForAnalytics.productExtId,
            name: dataForAnalytics.productName,
            price: dataForAnalytics.defaultPrice || 0,
            brand: dataForAnalytics.manufacturer,
            coupon: dataForAnalytics.couponCode || '',
            discount: dataForAnalytics.discount,
            list: dataForAnalytics.sectionName,
            position: dataForAnalytics.positionInSection,
          },
        ],
      },
    });
  }

  function sendEventViewCart(
    shippingGroups: CheckoutShippingGroup[],
    couponCode?: string,
  ) {
    const products = Object.values(
      shippingGroups.reduce(
        (
          acc: { [key: string]: CartItemDto & GtmEventForCart },
          group,
          groupIndex,
        ) => {
          const lastProducts =
            shippingGroups[groupIndex - 1]?.items.length || 0;

          group.items.forEach((product, productIndex) => {
            const key = `${product.id}-${product.priceType}`;

            if (acc[key]) {
              acc[key].quantity += product.quantity;
            } else {
              acc[key] = {
                id: product.id,
                quantity: product.quantity,
                price: product.price,
                productExtId: product.extId,
                productName: product.name,
                manufacturer: '',
                couponCode: couponCode || '',
                type: product.type,
                discount: product.price.priceNoDiscount
                  ? product.price.priceNoDiscount - product.price.price
                  : 0,
                sectionName: GtmTypesSectionNames.CHECKOUT,
                positionInSection: lastProducts + (productIndex + 1),
              };
            }
          });

          return acc;
        },
        {},
      ),
    );

    if (products.length > 1) {
      emitEcommerceEvent({
        actionType: 'view_cart',
        actionData: {
          products: products.map((product) => getProductFromCart(product)),
        },
      });
    }
  }

  function sendEventClick({
    dataForAnalytics,
    ...product
  }: Pick<ProductCardData, 'dataForAnalytics' | 'price'>) {
    if (!dataForAnalytics) return;

    emitEcommerceEvent({
      actionType: 'click',
      actionData: {
        products: [
          {
            id: dataForAnalytics.productExtId,
            name: dataForAnalytics.productName,
            price: product.price.value,
            brand: dataForAnalytics.manufacturer,
            coupon: dataForAnalytics.couponCode || '',
            discount: dataForAnalytics.discount,
            list: dataForAnalytics.sectionName,
            position: dataForAnalytics.positionInSection,
          },
        ],
      },
    });
  }

  function sendEventDetail(page: ProductIdPageData, prices: ProductOffer[]) {
    const calcDiscount = (priceNoDiscount: number, price: number) => {
      const result = priceNoDiscount - price;

      if (typeof result === 'number') {
        return parseFloat(result.toFixed(2));
      }

      return result;
    };

    prices.forEach((price) => {
      emitEcommerceEvent({
        actionType: 'detail',
        actionData: {
          products: [
            {
              id: page.extId || '',
              name: page.title || '',
              price: price.price,
              brand:
                page.attributes?.all[ProductAttributeId.MANUFACTURER]?.value ||
                '',
              coupon: '',
              discount: price.priceNoDiscount
                ? calcDiscount(price.priceNoDiscount, price.price)
                : 0,
              variant: ProductExpirationDate[price.type],
              list: GtmTypesSectionNames.PRODUCT,
              position: 1,
            },
          ],
        },
      });
    });

    // товар не в наличии
    if (!prices.length) {
      emitEcommerceEvent({
        actionType: 'detail',
        actionData: {
          products: [
            {
              id: page.extId || '',
              name: page.title || '',
              brand:
                page.attributes?.all[ProductAttributeId.MANUFACTURER]?.value ||
                '',
              coupon: '',
              list: GtmTypesSectionNames.PRODUCT_NO_PRICE,
              position: 1,
            },
          ],
        },
      });
    }
  }

  function getProductFromCart(data: CartItemDto & GtmEventForCart) {
    return {
      id: data.productExtId,
      name: data.productName,
      price: data.price?.price,
      brand: data.manufacturer,
      coupon: data.couponCode || '',
      discount: data.discount,
      variant: ProductExpirationDate[data.price?.type],
      quantity: Math.abs(data.quantity),
      list: data.sectionName,
      position: data.positionInSection,
    };
  }

  function sendEventAddToCart(data: CartItemDto & GtmEventForCart) {
    emitEcommerceEvent({
      actionType: 'add',
      actionData: {
        products: [getProductFromCart(data)],
      },
    });
  }

  function sendEventDeleteFromCart(data: CartItemDto & GtmEventForCart) {
    emitEcommerceEvent({
      actionType: 'remove',
      actionData: {
        products: [getProductFromCart(data)],
      },
    });
  }

  function sendEventRefund(order: IOrder) {
    const event = getEventFromOrder(order);

    if (event.products.length) {
      emitEcommerceEvent({
        actionType: 'refund',
        actionData: event,
      });
    }
  }

  function sendPurchaseEvent(orders?: ServerCheckoutOrder[]) {
    const actionDataList = orders
      ?.map((order) => getEventFromOrder(order))
      .filter((item) => item.products.length);

    if (actionDataList?.length) {
      actionDataList.forEach((actionData) => {
        emitEcommerceEvent({
          actionType: 'purchase',
          actionData,
        });
      });
    }
  }

  function getEventFromOrder(
    order: ServerCheckoutOrder | IOrder,
  ): GtmEventPurchase {
    const puschase: GtmEventPurchase = {
      actionField: {
        id: order.number || '',
        revenue: 0,
        coupon: order.couponCode,
      },
      products: [],
    };

    const detailed = (order.details || []).find((detail) => detail.actual);

    if (detailed) {
      puschase.actionField.revenue = detailed.total || 0;
      puschase.products.push(
        ...(detailed.items || []).map((product) => ({
          id: product.product?.code || '',
          name: product.product?.name || '',
          price: product.price || 0,
          coupon: order.couponCode || '',
          brand: '',
          discount: product.priceNoDiscount
            ? product.priceNoDiscount - (product.price || 0)
            : 0,
          variant: product.priceType
            ? ProductExpirationDate[
                product.priceType as ProductExpirationDateType
              ]
            : '',
          quantity: product.quantity || 0,
        })),
      );
    }

    return puschase;
  }

  return {
    purchase: sendPurchaseEvent,
    addToCart: sendEventAddToCart,
    deleteFromCart: sendEventDeleteFromCart,
    click: sendEventClick,
    productDetailPage: sendEventDetail,
    addToWishlist: sendEventAddToWishlist,
    viewCart: sendEventViewCart,
    promoClick: sendEventPromoClick,
    refund: sendEventRefund,
    promoView: sendEventPromoView,
    promoViewList: sendEventPromoViewList,
    login: emitEventLogin,
    impression: sendEventImpression,
    impressionList: sendEventImpressionList,
    changePage: emitChangePage,
    resetIsPageViewSended,
  };
}

const gtmEvent = useGtmEvents();

export { gtmEvent };
