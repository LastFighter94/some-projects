import {
  LocationQueryRaw,
  RouteLocationNormalizedLoaded,
  RouteLocationRaw,
  RouteParams,
  RouteParamsRaw,
  RouteRecordName,
} from 'vue-router';
import type { Pinia } from 'pinia';
import { useCityStore } from '@/entities/city/store';
import { routerName } from './model';
import { currentThemePages } from './theme-pages.ts';
import { getQueryValue } from './utils';

type RouterPathContextOptions =
  | { piniaInstance: Pinia; cityPrefix?: never }
  | { cityPrefix: string; piniaInstance?: never };

interface RouteCategoryId {
  id: string;
  query?: LocationQueryRaw;
  seo?: string;
}

interface CatalogRouteConfig {
  query?: LocationQueryRaw;
  params?: RouteParams;
  route: RouteLocationNormalizedLoaded;
}

function getDefaultPaths(
  formUrlWithCity: (
    name: routerName,
    params?: RouteParamsRaw,
    query?: LocationQueryRaw,
  ) => RouteLocationRaw,
) {
  const catalogRoutes = {
    promotionId: ({
      query = {},
      ...params
    }: RouteCategoryId): RouteLocationRaw =>
      formUrlWithCity(routerName.PROMO_ID, params, query),
    search: (query: LocationQueryRaw = {}): RouteLocationRaw =>
      formUrlWithCity(routerName.SEARCH, {}, query),
    mnnCatalog: ({
      query = {},
      ...params
    }: RouteCategoryId): RouteLocationRaw =>
      formUrlWithCity(routerName.MNN_CATALOG, params, query),
    manufacturerCatalog: ({
      query = {},
      ...params
    }: RouteCategoryId): RouteLocationRaw =>
      formUrlWithCity(routerName.MANUFACTURER_CATALOG, params, query),
    categoryId: ({
      query = {},
      ...params
    }: RouteCategoryId): RouteLocationRaw =>
      formUrlWithCity(routerName.CATALOG_BY_CATEGORY, params, query),
  };

  return {
    ...catalogRoutes,
    catalog: (config: CatalogRouteConfig) => {
      const { route, query = {} } = config;
      const routeParams = config.params || route.params;
      const id = getQueryValue('string', routeParams.id);
      const seo = getQueryValue('string', routeParams.seo);
      const defaultRouteCategoryParams = { id, seo, query };
      const catalogPageType = getCatalogPageType(route.name as RouteRecordName);
      let routeResult: RouteLocationRaw;

      if (catalogPageType.isPromotionPage) {
        routeResult = catalogRoutes.promotionId(defaultRouteCategoryParams);
      } else if (catalogPageType.isSearchPage) {
        routeResult = catalogRoutes.search(query);
      } else if (catalogPageType.isMnnPage) {
        routeResult = catalogRoutes.mnnCatalog(defaultRouteCategoryParams);
      } else if (catalogPageType.isManufacturerPage) {
        routeResult = catalogRoutes.manufacturerCatalog(
          defaultRouteCategoryParams,
        );
      } else {
        routeResult = catalogRoutes.categoryId(defaultRouteCategoryParams);
      }

      return routeResult;
    },
    productId: (id: string): RouteLocationRaw => {
      if (id.startsWith('bundle_')) {
        return formUrlWithCity(routerName.BUNDLE_ID, { id });
      }

      return formUrlWithCity(routerName.PRODUCT_ID, { id });
    },
    index: (): RouteLocationRaw => formUrlWithCity(routerName.INDEX),
    favorites: (): RouteLocationRaw => formUrlWithCity(routerName.FAVORITES),
    myProfile: (): RouteLocationRaw => formUrlWithCity(routerName.MY_PROFILE),
    myOrders: (): RouteLocationRaw => formUrlWithCity(routerName.MY_ORDERS),
    orderId: (id: string): RouteLocationRaw =>
      formUrlWithCity(routerName.ORDER_ID, { id }),
    termsAndConditions: (): RouteLocationRaw =>
      formUrlWithCity(routerName.TERMS_AND_CONDITIONS),
    ofertaPage: (): RouteLocationRaw => formUrlWithCity(routerName.OFERTA),
    promos: (): RouteLocationRaw => formUrlWithCity(routerName.PROMOS),
    promosBonus: (): RouteLocationRaw =>
      formUrlWithCity(routerName.PROMOS_BONUS),
    welcomeBonus: (): RouteLocationRaw =>
      formUrlWithCity(routerName.WELCOME_BONUS),
    benefits: (): RouteLocationRaw => formUrlWithCity(routerName.BENEFITS),
    FAQ: (): RouteLocationRaw => formUrlWithCity(routerName.FAQ),
    refund: (): RouteLocationRaw => formUrlWithCity(routerName.REFUND),
    club5: (): RouteLocationRaw => formUrlWithCity(routerName.CLUB_5),
    club6: (): RouteLocationRaw => formUrlWithCity(routerName.CLUB_6),
    aboutUs: (): RouteLocationRaw => formUrlWithCity(routerName.ABOUT_US),
    faqCertificates: (): RouteLocationRaw =>
      formUrlWithCity(routerName.FAQ_CERTIFICATES),
    partners: (): RouteLocationRaw => formUrlWithCity(routerName.PARTNERS),
    howToOrder: (): RouteLocationRaw =>
      formUrlWithCity(routerName.HOW_TO_ORDER),
    warranty: (): RouteLocationRaw => formUrlWithCity(routerName.WARRANTY),
    privacyPolicy: (): RouteLocationRaw =>
      formUrlWithCity(routerName.PRIVACY_POLICY),
    delivery: (): RouteLocationRaw => formUrlWithCity(routerName.DELIVERY),
    expressDelivery: (): RouteLocationRaw =>
      formUrlWithCity(routerName.EXPRESS_DELIVERY),
    paymentTypes: (): RouteLocationRaw =>
      formUrlWithCity(routerName.PAYMENT_TYPES),
    licenses: (): RouteLocationRaw => formUrlWithCity(routerName.LICENSES),
    ospId: (id: string): RouteLocationRaw =>
      formUrlWithCity(routerName.OSP_ID, { id }),
    ospLitteraId: (id: string): RouteLocationRaw =>
      formUrlWithCity(routerName.OSP_LITTERA_ID, { id }),
    ospAnalogs: (ospUrl: string): RouteLocationRaw =>
      formUrlWithCity(routerName.OSP_ANALOG, { id: ospUrl }),
    ospInstruction: (ospUrl: string): RouteLocationRaw =>
      formUrlWithCity(routerName.OSP_INSTRUCTION, { id: ospUrl }),
    checkout: (): RouteLocationRaw => formUrlWithCity(routerName.CHECKOUT),
    contacts: (): RouteLocationRaw => formUrlWithCity(routerName.CONTACTS),
    aptekiMap: (): RouteLocationRaw => formUrlWithCity(routerName.APTEKI_MAP),
    aptekiMetroMap: (metro: string): RouteLocationRaw =>
      formUrlWithCity(routerName.APTEKI_METRO_MAP, { metro }),
    aptekiId: (id: string): RouteLocationRaw =>
      formUrlWithCity(routerName.APTEKI_ID, { id }),
    aptekiList: (): RouteLocationRaw => formUrlWithCity(routerName.APTEKI_LIST),
    aptekiMetro: (): RouteLocationRaw =>
      formUrlWithCity(routerName.APTEKI_METRO),
    feedback: (): RouteLocationRaw => formUrlWithCity(routerName.FEEDBACK),
    faq: (): RouteLocationRaw => formUrlWithCity(routerName.FAQ),
    mnn: (): RouteLocationRaw => formUrlWithCity(routerName.MNN),
    manufacturer: (): RouteLocationRaw =>
      formUrlWithCity(routerName.MANUFACTURER),
    pravilaProgrammy: (): RouteLocationRaw =>
      formUrlWithCity(routerName.PRAVILA_PROGRAMMY),
    polzovatelskoeSoglashenie: (): RouteLocationRaw =>
      formUrlWithCity(routerName.POLZOVATELSKOE_SOGLASHENIE),
    recommendationTechnologies: (): RouteLocationRaw =>
      formUrlWithCity(routerName.RECOMMENDATION_TECHNOLOGIES),
    loyaltyProgram: (): RouteLocationRaw =>
      formUrlWithCity(routerName.LOYALTY_PROGRAM),
    loyaltyCard: (): RouteLocationRaw =>
      formUrlWithCity(routerName.LOYALTY_CARD),
    thanksForOrderOnlyString: (orderId: number): string => {
      const url = currentThemePages[routerName.THANKS_FOR_ORDER].replace(
        '/:city?',
        '',
      );

      return `${url}?code=${orderId}`;
    },
    thanksForOrder: (orderIds: number[]): RouteLocationRaw =>
      formUrlWithCity(
        routerName.THANKS_FOR_ORDER,
        {},
        { code: orderIds.toString() },
      ),
    mobileApp: (): RouteLocationRaw => formUrlWithCity(routerName.MOBILE_APP),
    advertisingPlacement: (): RouteLocationRaw =>
      formUrlWithCity(routerName.ADVERTISING_PLACEMENT),
    promotion: (query: LocationQueryRaw = {}): RouteLocationRaw =>
      formUrlWithCity(routerName.PROMOTIONS, {}, query),
    article: (query: LocationQueryRaw = {}): RouteLocationRaw =>
      formUrlWithCity(routerName.ARTICLES, {}, query),
    articleId: (id: string): RouteLocationRaw =>
      formUrlWithCity(routerName.ARTICLE_ID, { id }),
    vacations: (): RouteLocationRaw => formUrlWithCity(routerName.VACATIONS),
    topMenedzhment: (): RouteLocationRaw =>
      formUrlWithCity(routerName.TOP_MENEDZHMENT),
    news: (query: LocationQueryRaw = {}): RouteLocationRaw =>
      formUrlWithCity(routerName.NEWS, {}, query),
    newsId: (id: string): RouteLocationRaw =>
      formUrlWithCity(routerName.NEWS_ID, { id }),
    cookiesPage: (): RouteLocationRaw => formUrlWithCity(routerName.COOKIE),
    dermakosmetika: (): RouteLocationRaw =>
      formUrlWithCity(routerName.DERMAKOSMETIKA),
    nikorette: (): RouteLocationRaw => formUrlWithCity(routerName.NIKORETTE),
    otProstudy: (): RouteLocationRaw =>
      formUrlWithCity(routerName.DERMAKOSMETIKA),
    brainmaxPage: (): RouteLocationRaw => formUrlWithCity(routerName.BRAINMAX),
    evalarLab: (): RouteLocationRaw => formUrlWithCity(routerName.EVALAR_LAB),
    vichy: (): RouteLocationRaw => formUrlWithCity(routerName.VICHY),
    nutricia: (): RouteLocationRaw => formUrlWithCity(routerName.NUTRICIA),
    laRochePosay: (): RouteLocationRaw =>
      formUrlWithCity(routerName.LA_ROCHE_POSAY),
    vitaMarket: (): RouteLocationRaw => formUrlWithCity(routerName.VITA_MARKET),
    certificates: (): RouteLocationRaw =>
      formUrlWithCity(routerName.CERTIFICATES),
    questionsAnswersCert: (): RouteLocationRaw =>
      formUrlWithCity(routerName.QUESTIONS_ANSWERS_CERT),
    posovetudermatologa: (): RouteLocationRaw =>
      formUrlWithCity(routerName.POSOVETUDERMATOLOGA),
    rent: (): RouteLocationRaw => formUrlWithCity(routerName.RENT),
    zdorovieZhkt: (): RouteLocationRaw =>
      formUrlWithCity(routerName.ZDOROVIE_ZHKT),
    eucerin: (): RouteLocationRaw => formUrlWithCity(routerName.EUCERIN),
    kalinaPharm: (): RouteLocationRaw =>
      formUrlWithCity(routerName.KALINAPHARM),
    bioderma: (): RouteLocationRaw => formUrlWithCity(routerName.BIODERMA),
    provitalEnergy: (): RouteLocationRaw =>
      formUrlWithCity(routerName.PROVITAL_ENERGY),
    lekopttorg: (): RouteLocationRaw => formUrlWithCity(routerName.LEKOPTTORG),
    nurofen: (): RouteLocationRaw => formUrlWithCity(routerName.NUROFEN),
    lectory: (): RouteLocationRaw => formUrlWithCity(routerName.LECTORY),
    artra: (): RouteLocationRaw => formUrlWithCity(routerName.ARTRA),
    kontaktnyeLinzi: (): RouteLocationRaw =>
      formUrlWithCity(routerName.KONTAKTNYE_LINZI),
    bringFriend: (): RouteLocationRaw =>
      formUrlWithCity(routerName.BRING_FRIEND),
    referral: (code: string): RouteLocationRaw =>
      formUrlWithCity(routerName.REFERRAL, { code }),
  };
}

export const routerPath = getDefaultPaths(formUrlWithCity);

export function routerPathContext(options?: RouterPathContextOptions) {
  const cityStore =
    options && 'cityPrefix' in options
      ? { cityPrefix: options.cityPrefix }
      : useCityStore(options?.piniaInstance);

  function formUrlWithCity(
    name: routerName,
    params: RouteParamsRaw = {},
    query: LocationQueryRaw = {},
  ): RouteLocationRaw {
    const newParams = { ...(params || {}) };

    if (cityStore.cityPrefix) {
      newParams.city = cityStore.cityPrefix;
    }

    return {
      name,
      params: newParams,
      query,
    };
  }

  return getDefaultPaths(formUrlWithCity);
}

export function formUrlWithCity(
  name: routerName,
  params: RouteParamsRaw = {},
  query: LocationQueryRaw = {},
): RouteLocationRaw {
  const cityStore = useCityStore();
  const newParams = { ...(params || {}) };

  if (cityStore.cityPrefix) {
    newParams.city = cityStore.cityPrefix;
  }

  return {
    name,
    params: newParams,
    query,
  };
}

export function getCatalogPageType(routeName: RouteRecordName) {
  return {
    isPromotionPage: routeName === routerName.PROMO_ID,
    isSearchPage: routeName === routerName.SEARCH,
    isMnnPage: routeName === routerName.MNN_CATALOG,
    isManufacturerPage: routeName === routerName.MANUFACTURER_CATALOG,
    isDefaultPage: routeName === routerName.CATALOG_BY_CATEGORY,
  };
}
