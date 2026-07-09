import { NuxtPage } from '@nuxt/schema';
import { currentThemePages } from './theme-pages.ts';
import { routerName } from './model.ts';

export default function router(pages: NuxtPage[]) {
  pages.splice(0, pages.length);
  pages.push({
    name: routerName.INDEX,
    path: currentThemePages[routerName.INDEX],
    file: '@/pages/home',
  });
  pages.push({
    name: routerName.CATALOG_BY_CATEGORY,
    path: currentThemePages[routerName.CATALOG_BY_CATEGORY],
    file: '@/pages/catalog',
  });
  pages.unshift({
    name: routerName.BUNDLE_ID,
    path: currentThemePages[routerName.BUNDLE_ID],
    file: '@/pages/bundle-id',
  });
  pages.push({
    name: routerName.PRODUCT_ID,
    path: currentThemePages[routerName.PRODUCT_ID],
    file: '@/pages/product-id',
  });
  pages.push({
    name: routerName.SEARCH,
    path: currentThemePages[routerName.SEARCH],
    file: '@/pages/search',
  });
  pages.push({
    name: routerName.OSP_ID,
    path: currentThemePages[routerName.OSP_ID],
    file: '@/pages/osp-id',
  });
  pages.push({
    name: routerName.OSP_ANALOG,
    path: currentThemePages[routerName.OSP_ANALOG],
    file: '@/pages/analog',
  });
  pages.push({
    name: routerName.CACHE_TEST,
    path: currentThemePages[routerName.CACHE_TEST],
    file: '@/pages/test',
  });
  pages.push({
    name: routerName.OSP_LITTERA_ID,
    path: currentThemePages[routerName.OSP_LITTERA_ID],
    file: '@/pages/osp-littera-id',
  });
  pages.push({
    name: routerName.OSP_INSTRUCTION,
    path: currentThemePages[routerName.OSP_INSTRUCTION],
    file: '@/pages/osp-instruction',
  });
  pages.push({
    name: routerName.CHECKOUT,
    path: currentThemePages[routerName.CHECKOUT],
    file: '@/pages/checkout',
  });
  pages.push({
    name: routerName.FAVORITES,
    path: currentThemePages[routerName.FAVORITES],
    file: '@/pages/favorites',
  });
  pages.push({
    name: routerName.MY_PROFILE,
    path: currentThemePages[routerName.MY_PROFILE],
    file: '@/pages/my-profile',
  });
  pages.push({
    name: routerName.TERMS_AND_CONDITIONS,
    path: currentThemePages[routerName.TERMS_AND_CONDITIONS],
    file: '@/pages/terms-and-conditions',
  });
  pages.push({
    name: routerName.CONTACTS,
    path: currentThemePages[routerName.CONTACTS],
    file: '@/pages/contacts',
  });
  pages.push({
    name: routerName.APTEKI_MAP,
    path: currentThemePages[routerName.APTEKI_MAP],
    file: '@/pages/apteki-map',
  });
  pages.push({
    name: routerName.APTEKI_METRO_MAP,
    path: currentThemePages[routerName.APTEKI_METRO_MAP],
    file: '@/pages/apteki-map',
  });
  pages.push({
    name: routerName.APTEKI_ID,
    path: currentThemePages[routerName.APTEKI_ID],
    file: '@/pages/apteki-id',
  });
  pages.push({
    name: routerName.APTEKI_LIST,
    path: currentThemePages[routerName.APTEKI_LIST],
    file: '@/pages/apteki-list',
  });
  pages.push({
    name: routerName.APTEKI_METRO,
    path: currentThemePages[routerName.APTEKI_METRO],
    file: '@/pages/apteki-metro',
  });
  pages.push({
    name: routerName.MNN,
    path: currentThemePages[routerName.MNN],
    file: '@/pages/mnn',
  });
  pages.push({
    name: routerName.MNN_CATALOG,
    path: currentThemePages[routerName.MNN_CATALOG],
    file: '@/pages/mnn-catalog',
  });
  pages.push({
    name: routerName.FEEDBACK,
    path: currentThemePages[routerName.FEEDBACK],
    file: '@/pages/feedback',
  });
  pages.push({
    name: routerName.MANUFACTURER,
    path: currentThemePages[routerName.MANUFACTURER],
    file: '@/pages/manufacturer',
  });
  pages.push({
    name: routerName.MANUFACTURER_CATALOG,
    path: currentThemePages[routerName.MANUFACTURER_CATALOG],
    file: '@/pages/manufacturer-catalog',
  });
  pages.push({
    name: routerName.MY_ORDERS,
    path: currentThemePages[routerName.MY_ORDERS],
    file: '@/pages/my-orders',
  });
  pages.push({
    name: routerName.ORDER_ID,
    path: currentThemePages[routerName.ORDER_ID],
    file: '@/pages/order-id',
  });
  pages.push({
    name: routerName.THANKS_FOR_ORDER,
    path: currentThemePages[routerName.THANKS_FOR_ORDER],
    file: '@/pages/thanks-for-order',
  });
  pages.push({
    name: routerName.PRAVILA_PROGRAMMY,
    path: currentThemePages[routerName.PRAVILA_PROGRAMMY],
    file: '@/pages/pravila-programmy',
  });
  pages.push({
    name: routerName.PROMOS,
    path: currentThemePages[routerName.PROMOS],
    file: '@/pages/promos',
  });
  pages.push({
    name: routerName.BENEFITS,
    path: currentThemePages[routerName.BENEFITS],
    file: '@/pages/benefits',
  });
  pages.push({
    name: routerName.FAQ,
    path: currentThemePages[routerName.FAQ],
    file: '@/pages/faq',
  });
  pages.push({
    name: routerName.REFUND,
    path: currentThemePages[routerName.REFUND],
    file: '@/pages/refund',
  });
  pages.push({
    name: routerName.CLUB_5,
    path: currentThemePages[routerName.CLUB_5],
    file: '@/pages/club-5',
  });
  pages.push({
    name: routerName.PARTNERS,
    path: currentThemePages[routerName.PARTNERS],
    file: '@/pages/partners',
  });
  pages.push({
    name: routerName.HOW_TO_ORDER,
    path: currentThemePages[routerName.HOW_TO_ORDER],
    file: '@/pages/how-to-order',
  });
  pages.push({
    name: routerName.DELIVERY,
    path: currentThemePages[routerName.DELIVERY],
    file: '@/pages/delivery',
  });
  pages.push({
    name: routerName.EXPRESS_DELIVERY,
    path: currentThemePages[routerName.EXPRESS_DELIVERY],
    file: '@/pages/expressdelivery',
  });
  pages.push({
    name: routerName.PAYMENT_TYPES,
    path: currentThemePages[routerName.PAYMENT_TYPES],
    file: '@/pages/payment-types',
  });
  pages.push({
    name: routerName.LICENSES,
    path: currentThemePages[routerName.LICENSES],
    file: '@/pages/licenses',
  });
  pages.push({
    name: routerName.WARRANTY,
    path: currentThemePages[routerName.WARRANTY],
    file: '@/pages/warranty',
  });
  pages.push({
    name: routerName.POLZOVATELSKOE_SOGLASHENIE,
    path: currentThemePages[routerName.POLZOVATELSKOE_SOGLASHENIE],
    file: '@/pages/polzovatelskoe-soglashenie',
  });
  pages.push({
    name: routerName.PRIVACY_POLICY,
    path: currentThemePages[routerName.PRIVACY_POLICY],
    file: '@/pages/privacy-policy',
  });
  pages.push({
    name: routerName.RECOMMENDATION_TECHNOLOGIES,
    path: currentThemePages[routerName.RECOMMENDATION_TECHNOLOGIES],
    file: '@/pages/recommendation-technologies',
  });
  pages.push({
    name: routerName.YANDEX_AUTH,
    path: currentThemePages[routerName.YANDEX_AUTH],
    file: '@/pages/yandex-auth',
  });
  pages.push({
    name: routerName.TINKOFF_AUTH,
    path: currentThemePages[routerName.TINKOFF_AUTH],
    file: '@/pages/tinkoff-auth',
  });
  pages.push({
    name: routerName.LOYALTY_PROGRAM,
    path: currentThemePages[routerName.LOYALTY_PROGRAM],
    file: '@/pages/loyalty-program',
  });
  pages.push({
    name: routerName.CLUB_6,
    path: currentThemePages[routerName.CLUB_6],
    file: '@/pages/club-6',
  });
  pages.push({
    name: routerName.FAQ_CERTIFICATES,
    path: currentThemePages[routerName.FAQ_CERTIFICATES],
    file: '@/pages/faq-certificates',
  });
  pages.push({
    name: routerName.PROMOS_BONUS,
    path: currentThemePages[routerName.PROMOS_BONUS],
    file: '@/pages/promos-bonus',
  });
  pages.push({
    name: routerName.WELCOME_BONUS,
    path: currentThemePages[routerName.WELCOME_BONUS],
    file: '@/pages/welcome-bonus',
  });
  pages.push({
    name: routerName.ABOUT_US,
    path: currentThemePages[routerName.ABOUT_US],
    file: '@/pages/about-us',
  });
  pages.push({
    name: routerName.OFERTA,
    path: currentThemePages[routerName.OFERTA],
    file: '@/pages/oferta',
  });
  pages.push({
    name: routerName.LOYALTY_CARD,
    path: currentThemePages[routerName.LOYALTY_CARD],
    file: '@/pages/loyalty-card',
  });
  pages.push({
    name: routerName.PROMOTIONS,
    path: currentThemePages[routerName.PROMOTIONS],
    file: '@/pages/promotions',
  });
  pages.push({
    name: routerName.PROMO_ID,
    path: currentThemePages[routerName.PROMO_ID],
    file: '@/pages/promotion-id',
  });
  pages.push({
    name: routerName.MOBILE_APP,
    path: currentThemePages[routerName.MOBILE_APP],
    file: '@/pages/mobile-app',
  });
  pages.push({
    name: routerName.ARTICLES,
    path: currentThemePages[routerName.ARTICLES],
    file: '@/pages/articles',
  });
  pages.push({
    name: routerName.ARTICLE_ID,
    path: currentThemePages[routerName.ARTICLE_ID],
    file: '@/pages/article-id',
  });
  pages.push({
    name: routerName.ADVERTISING_PLACEMENT,
    path: currentThemePages[routerName.ADVERTISING_PLACEMENT],
    file: '@/pages/advertising-placement',
  });
  pages.push({
    name: routerName.VACATIONS,
    path: currentThemePages[routerName.VACATIONS],
    file: '@/pages/vacations',
  });
  pages.push({
    name: routerName.TOP_MENEDZHMENT,
    path: currentThemePages[routerName.TOP_MENEDZHMENT],
    file: '@/pages/top-menedzhment',
  });
  pages.push({
    name: routerName.NEWS,
    path: currentThemePages[routerName.NEWS],
    file: '@/pages/news',
  });
  pages.push({
    name: routerName.NEWS_ID,
    path: currentThemePages[routerName.NEWS_ID],
    file: '@/pages/news-id',
  });
  pages.push({
    name: routerName.COOKIE,
    path: currentThemePages[routerName.COOKIE],
    file: '@/pages/cookie',
  });
  pages.push({
    name: routerName.BRAINMAX,
    path: currentThemePages[routerName.BRAINMAX],
    file: '@/pages/brainmax',
  });
  pages.push({
    name: routerName.EVALAR_LAB,
    path: currentThemePages[routerName.EVALAR_LAB],
    file: '@/pages/evalar-lab',
  });
  pages.push({
    name: routerName.VICHY,
    path: currentThemePages[routerName.VICHY],
    file: '@/pages/vichy',
  });
  pages.push({
    name: routerName.LA_ROCHE_POSAY,
    path: currentThemePages[routerName.LA_ROCHE_POSAY],
    file: '@/pages/la-roche-posay',
  });
  pages.push({
    name: routerName.DERMAKOSMETIKA,
    path: currentThemePages[routerName.DERMAKOSMETIKA],
    file: '@/pages/dermakosmetika',
  });
  pages.push({
    name: routerName.OT_PROSTUDY,
    path: currentThemePages[routerName.OT_PROSTUDY],
    file: '@/pages/ot-prostudy-i-grippa',
  });
  pages.push({
    name: routerName.NIKORETTE,
    path: currentThemePages[routerName.NIKORETTE],
    file: '@/pages/nikorette',
  });
  pages.push({
    name: routerName.NUTRICIA,
    path: currentThemePages[routerName.NUTRICIA],
    file: '@/pages/nutricia',
  });
  pages.push({
    name: routerName.VITA_MARKET,
    path: currentThemePages[routerName.VITA_MARKET],
    file: '@/pages/vita-market',
  });
  pages.push({
    name: routerName.CERTIFICATES,
    path: currentThemePages[routerName.CERTIFICATES],
    file: '@/pages/certificates',
  });
  pages.push({
    name: routerName.QUESTIONS_ANSWERS_CERT,
    path: currentThemePages[routerName.QUESTIONS_ANSWERS_CERT],
    file: '@/pages/voprosy-otvety-cert',
  });
  pages.push({
    name: routerName.USER_AUTH,
    path: currentThemePages[routerName.USER_AUTH],
    file: '@/pages/loyalty-registration',
  });
  pages.push({
    name: routerName.POSOVETUDERMATOLOGA,
    path: currentThemePages[routerName.POSOVETUDERMATOLOGA],
    file: '@/pages/posovetudermatologa',
  });
  pages.push({
    name: routerName.RENT,
    path: currentThemePages[routerName.RENT],
    file: '@/pages/rent',
  });
  pages.push({
    name: routerName.ZDOROVIE_ZHKT,
    path: currentThemePages[routerName.ZDOROVIE_ZHKT],
    file: '@/pages/zdorovie-zhkt',
  });
  pages.push({
    name: routerName.EUCERIN,
    path: currentThemePages[routerName.EUCERIN],
    file: '@/pages/eucerin',
  });
  pages.push({
    name: routerName.KALINAPHARM,
    path: currentThemePages[routerName.KALINAPHARM],
    file: '@/pages/kalina-pharm',
  });
  pages.push({
    name: routerName.BIODERMA,
    path: currentThemePages[routerName.BIODERMA],
    file: '@/pages/bioderma',
  });
  pages.push({
    name: routerName.PROVITAL_ENERGY,
    path: currentThemePages[routerName.PROVITAL_ENERGY],
    file: '@/pages/provital-energy',
  });
  pages.push({
    name: routerName.LEKOPTTORG,
    path: currentThemePages[routerName.LEKOPTTORG],
    file: '@/pages/lekopttorg',
  });
  pages.push({
    name: routerName.NUROFEN,
    path: currentThemePages[routerName.NUROFEN],
    file: '@/pages/nurofen',
  });
  pages.push({
    name: routerName.ARTRA,
    path: currentThemePages[routerName.ARTRA],
    file: '@/pages/artra',
  });
  pages.push({
    name: routerName.LECTORY,
    path: currentThemePages[routerName.LECTORY],
    file: '@/pages/lectory366',
  });
  pages.push({
    name: routerName.REFERRAL,
    path: currentThemePages[routerName.REFERRAL],
    file: '@/pages/referral',
  });
  pages.push({
    name: routerName.KONTAKTNYE_LINZI,
    path: currentThemePages[routerName.KONTAKTNYE_LINZI],
    file: '@/pages/kontaktnye-linzi',
  });
  pages.push({
    name: routerName.BRING_FRIEND,
    path: currentThemePages[routerName.BRING_FRIEND],
    file: '@/pages/bring-friend',
  });
  pages.forEach((page) => {
    // Добавляем ключ для каждого роута
    page.meta = page.meta || {};
    page.meta.key = (route: any) => route.params.id;
  });
}
