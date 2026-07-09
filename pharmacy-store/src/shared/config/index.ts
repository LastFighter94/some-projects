import { LabelDto } from '@/entities/product';
import { THEME } from '@/shared/lib/theme';

const isDefaultTheme = import.meta.env.VITE_THEME === THEME.THIRTY_SIX_SIX;

export const SHELF_DAYS = ['день', 'дня', 'дней'];
export const BONUS_LOCALE = ['бонус', 'бонуса', 'бонусов'];
export const AVAILABLE_PHARMACY_LOCALE = ['аптеке', 'аптеках', 'аптеках'];
export const TOTAL_PRODUCT_LOCALE = ['товар', 'товара', 'товаров'];
export const NUM_PRODUCTS_PER_PAGE = 28;
export const CATALOG_SPINNER_SIZE = 80;
export const CACHE_TIME = 1800; // 1800 seconds = 30 minutes
export const QUERY_DELIMITER = '_-_';
export const QUERY_RANGE_DELIMITER = '_to_';
export const ABSTRACT_ATTRIBUTE_NAME_NOT_FOUND = 'Не определено';
export const HYDRATE_INTERACTION = ['mouseover', 'click', 'touchstart'];
export const RECIPE_LABEL_CODE = 'recipe';
export const KEY_OF_SAVED_VIEWED_PRODUCTS = 'viewedProduct';
export const KEY_OF_SAVED_FAVORITE_PRODUCTS = 'favoriteItems';
export const KEY_OF_SAVED_FAVORITE_PHARMACY = 'favoritePharmacy';
export const KEY_OF_SAVED_FAVORITE_PHARMACIES = 'favoritePharmacies';
export const KEY_OF_NEED_FOR_HINT = 'needForHint';
export const KEY_OF_SAVED_ADDRESSES = 'savedAddresses';
export const ASM_SESSION_SYNC_TOKEN = 'asmSessionSyncToken'; // токен чтоб проверить что мы инициализировали sessionStorage(клиентский путь) для этого АСМ
export const KEY_OF_SAVED_GET_METHOD = 'selectedGetMethod';
export const KEY_OF_SAVED_METRO_LIST = 'metroList';
export const KEY_OF_SAVED_METRO_REGION = 'metroListRegion';
export const KEY_OF_ACCESS_TOKEN = 'accessToken';
export const KEY_OF_ASM_ACCESS_TOKEN = 'asmAccessToken';
export const KEY_OF_ASM_TIMESTAMP = 'asmTimestamp';
export const KEY_OF_ADMIN_ACCESS_TOKEN = 'adminAccessToken';
export const KEY_OF_REFRESH_TOKEN = 'refreshToken';
export const MAX_VIEWED_PRODUCTS_LENGTH = 10;
export const MAX_NUM_ARTICLES_PER_PAGE = 20;
export const MAX_NUM_ARTICLES_IN_SLIDER = 18;
export const KEY_OF_COOKIE_MODAL = 'isShowCookieModal';
export const KEY_OF_AUTH_MODAL = 'isShowAuthModal';
export const AUTH_MODAL_SOURCE_PATH = 'authModalSourcePath';
export const ONE_CLICK_DATA = 'oneClickData';

export const BREAKPOINTS = {
  TABLET: 768,
};

export const deliveryHomeLabel: LabelDto = {
  code: 'delivery',
  colorBackground: isDefaultTheme ? '#2961B7' : '#00997b',
  colorText: '#ffffff',
  hint: '',
  link: '',
  name: 'Доставим в аптеку',
  priority: 0,
  type: 'LABEL',
};

export const deliveryPharmacyLabel: LabelDto = {
  code: 'delivery',
  colorBackground: isDefaultTheme ? '#07b289' : '#db4b61',
  colorText: '#ffffff',
  hint: '',
  link: '',
  name: 'Есть в любимой аптеке',
  priority: 0,
  type: 'LABEL',
};

export const deliveryLabel: LabelDto = {
  code: 'delivery',
  colorBackground: isDefaultTheme ? '#1560bd' : '#00997b',
  colorText: '#ffffff',
  hint: 'Доставляется на дом курьером',
  link: '',
  name: 'Доставим на дом',
  priority: 0,
  type: 'LABEL',
};

export const hasInFavoriteStoreLabel: LabelDto = {
  code: 'hasInFavoriteStore',
  colorBackground: isDefaultTheme ? '#07b289' : '#db4b61',
  colorText: '#ffffff',
  hint: '',
  link: '',
  name: 'Есть в любимой аптеке',
  priority: 0,
  type: 'LABEL',
};

export const hasNotInFavoriteStoreLabel: LabelDto = {
  code: 'hasNotInFavoriteStoreLabel',
  colorBackground: isDefaultTheme ? '#ecfbf7' : '#fae4e7',
  colorText: isDefaultTheme ? '#07b289' : '#db4b61',
  hint: '',
  link: '',
  name: isDefaultTheme ? 'Нет в любимой аптеке' : 'Нет в любимой аптеке',
  priority: 0,
  type: 'LABEL',
};

export const recipeLabel: LabelDto = {
  code: 'recipe',
  colorBackground: isDefaultTheme ? '#fdd0e4' : '#ffe68f',
  colorText: '#212121',
  hint: 'Товар продается только по рецепту',
  link: '',
  name: 'По рецепту',
  priority: 0,
  type: 'LABEL',
};

export const noHomeDeliveryLabel: LabelDto = {
  code: 'no-home-delivery',
  colorBackground: '#f80072',
  colorText: '#fff',
  hint: 'Не доставляем на дом',
  link: '',
  name: 'По рецепту',
  priority: 0,
  type: 'LABEL',
};

export { default as seoConfig } from './seo';
export { default as microMarkupConfig } from './micro-markup';
export * from './auth';
