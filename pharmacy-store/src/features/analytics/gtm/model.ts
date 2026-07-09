export enum GtmTypesSectionNames {
  MAIN_PAGE = 'Главная',
  CATALOG = 'Каталог',
  SEARCH = 'Результаты поиска',
  ANALOGUES_FROM_PRODUCT = 'Аналоги товара',
  ANALOG_FROM_OSP = 'Аналоги',
  RECOMMENDATIONS = 'С этим товаром покупают',
  VIEWED_PRODUCTS = 'Недавно просмотренные товары',
  PRODUCT_FORM_FROM_PRODUCT = 'Формы выпуска',
  PRODUCT_FORM_FROM_OSP = 'Формы выпуска из ОСП',
  ANALOGUES_BY_ACTIVE_SUBSTANCE = 'Действующее вещество',
  FAVORITE = 'Избранное',
  PRODUCT = 'Детальная страница товара',
  PRODUCT_NO_PRICE = 'Детальная страница товара не в наличии',
  CHECKOUT = 'Корзина',
}

export interface GtmPromoViewType {
  creative: string;
  creative_slot: string;
  id: string;
  name: string;
  position: number;
}

export type GtmEventActionType =
  | 'impressions'
  | 'click'
  | 'detail'
  | 'add'
  | 'remove'
  | 'purchase'
  | 'promoView'
  | 'promoClick'
  | 'add_to_wishlist'
  | 'view_cart'
  | 'refund';

export interface GtmEventPurchase {
  actionField: {
    id: string;
    revenue: number;
    coupon?: string | null;
  };
  products: Omit<GtmEventProductFields, 'list' | 'position'>[];
}

export interface GtmEventForCart {
  manufacturer: string;
  productExtId: string;
  productName: string;
  discount: number;
  sectionName: string;
  positionInSection: number;
  couponCode?: string;
  defaultPrice?: number;
}

interface GtmEventEcommerceParams<
  T extends GtmEventActionType,
  D = { products: GtmEventProductFields[] },
> {
  actionType: T;
  actionData: D;
}

type ProductWithoutQuantityAndVariant = {
  products: Omit<GtmEventProductFields, 'quantity' | 'variant'>[];
};

type ProductWithoutQuantity = {
  products: Omit<GtmEventProductFields, 'quantity'>[];
};

interface Promotion {
  promotions: {
    id: string;
    name: string;
    creative: string;
    creative_slot: string;
    position: number;
  }[];
}

export enum GtmEventLoginType {
  yandex = 'yandex',
  sms = 'sms',
  tinkoff = 'tinkoff',
}

export type GtMEventEcommerce =
  | GtmEventEcommerceParams<'purchase' | 'refund', GtmEventPurchase>
  | GtmEventEcommerceParams<'add' | 'remove' | 'view_cart'>
  | GtmEventEcommerceParams<
      'click' | 'add_to_wishlist',
      ProductWithoutQuantityAndVariant
    >
  | GtmEventEcommerceParams<'detail', ProductWithoutQuantity>
  | GtmEventEcommerceParams<'promoView' | 'promoClick', Promotion>
  | GtmEventEcommerceParams<
      'impressions',
      (Omit<GtmEventProductFields, 'quantity' | 'variant'> & {
        quantity?: number;
        variant?: string;
      })[]
    >;

interface GtmEventProductFields {
  id: string;
  name: string;
  brand: string;
  coupon?: string | null;
  discount?: number;
  list?: string;
  position?: number;
  price?: number;
  quantity?: number;
  variant?: string;
}
