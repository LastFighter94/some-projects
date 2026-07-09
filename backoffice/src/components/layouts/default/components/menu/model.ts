// import type { MenuItem } from '@/components/layouts/default/components/menu/model.ts';
import { routerUrls } from '@/router';
import { id } from '@/helpers/index.ts';
import { Roles, RouterNames } from '@/router/model.ts';
import { translate } from '@/utils/i18n.ts';

export interface MenuItem {
  id: string
  name: string
  url: string
  icon?: string
  items?: Array<MenuItem>
  showSeparateLine?: boolean
  roles: Roles[]
}

export const leftMenuItems: Array<MenuItem> = [
  { // Главная
    id: id(), name: translate('menu.main'), icon: 'home', url: routerUrls[RouterNames.home] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER, Roles.CONTACT_CENTER],
  },
  { // Интернализация
    id: id(),
    name: translate('menu.i13n'),
    icon: 'clipboard-list',
    url: routerUrls[RouterNames.i13n] as string,
    roles: [Roles.ROOT, Roles.ADMIN],
    items: [
      // Интернализация - Страны
      { id: id(), name: translate('menu.countries'), url: routerUrls[RouterNames.i13nCountries] as string, roles: [Roles.ROOT, Roles.ADMIN] },
      // Интернализация - Языки
      { id: id(), name: translate('menu.languages'), url: routerUrls[RouterNames.i13nLanguages] as string, roles: [Roles.ROOT, Roles.ADMIN] },
      // Интернализация - Базовый магазин
      { id: id(), name: translate('menu.basestores'), url: routerUrls[RouterNames.i13nBaseStores] as string, roles: [Roles.ROOT, Roles.ADMIN] },
      // Интернализация - Регионы
      { id: id(), name: translate('menu.regions'), url: routerUrls[RouterNames.i13nRegions] as string, roles: [Roles.ROOT, Roles.ADMIN] },
      // Интернализация - Города
      { id: id(), name: translate('menu.cities'), url: routerUrls[RouterNames.i13nCities] as string, roles: [Roles.ROOT, Roles.ADMIN] },
      // Интернализация - Метро
      { id: id(), name: translate('menu.metros'), url: routerUrls[RouterNames.i13nMetros] as string, roles: [Roles.ROOT, Roles.ADMIN] },
      // Интернализация - Склады
      { id: id(), name: translate('menu.stores'), url: routerUrls[RouterNames.i13nStores] as string, roles: [Roles.ROOT, Roles.ADMIN] },
      // Интернализация - Типы складов
      { id: id(), name: translate('menu.storeTypes'), url: routerUrls[RouterNames.i13nStoreTypes] as string, roles: [Roles.ROOT, Roles.ADMIN] },
      // Интернализация - Бренды складов
      { id: id(), name: translate('menu.storehouseBrand'), url: routerUrls[RouterNames.i13nStorehouseBrand] as string, roles: [Roles.ROOT, Roles.ADMIN] },
      // Интернализация - Расписание складов
      { id: id(), name: translate('menu.schedules'), url: routerUrls[RouterNames.i13nSchedules] as string, roles: [Roles.ROOT, Roles.ADMIN] },
      // Интернализация - Локали
      { id: id(), name: translate('menu.locales'), url: routerUrls[RouterNames.i13nLocales] as string, roles: [Roles.ROOT, Roles.ADMIN] },
      // Интернализация - Локализация текста
      { id: id(), name: translate('menu.localization'), url: routerUrls[RouterNames.i13nLocalization] as string, roles: [Roles.ROOT, Roles.ADMIN] },
      // Интернализация - Типы прайс-листов
      { id: id(), name: translate('menu.priceTypes'), url: routerUrls[RouterNames.i13nPriceTypes] as string, roles: [Roles.ROOT, Roles.ADMIN] },
    ],
  },
  { // Каталог
    id: id(),
    name: translate('menu.catalog'),
    icon: 'bookmark-alt',
    url: routerUrls[RouterNames.catalog] as string,
    roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    items: [
      // Каталог - Товары
      { id: id(), name: translate('menu.products'), url: routerUrls[RouterNames.catalogProducts] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },

      // Каталог - Наполнение товара
      {
        id: id(),
        name: translate('menu.fillingProduct'),
        url: routerUrls[RouterNames.fillingProduct] as string,
        roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
        items: [
          // Каталог - Штрихкоды
          // { id: id(), name: translate('menu.barcodes'), url: routerUrls[RouterNames.barcodes] as string },

          // Каталог - Лейблы
          { id: id(), name: translate('menu.labels'), url: routerUrls[RouterNames.labels] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },

          // Каталог - Управление атрибутами - Атрибуты категорий - Анатомо-терапевтическая группа (АТХ)
          // { id: id(), name: translate('menu.anatomicalTherapeuticGroup'), url: routerUrls[RouterNames.catalogAnatomicalTherapeuticGroup] as string },

          // Каталог - Бренды
          { id: id(), name: translate('menu.brands'), url: routerUrls[RouterNames.catalogBrands] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },

          // Каталог - Управление атрибутами - Атрибуты категорий - Действующее вещество (МНН)
          { id: id(), name: translate('menu.activeSubstance'), url: routerUrls[RouterNames.catalogActiveSubstance] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },

          // Каталог - Управление атрибутами - Атрибуты категорий - Единицы измерения
          { id: id(), name: translate('menu.unitsMeasurement'), url: routerUrls[RouterNames.catalogUnitsMeasurement] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },

          // Каталог - Производитель
          { id: id(), name: translate('menu.manufacturers'), url: routerUrls[RouterNames.manufacturers] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },

          // Каталог - Управление атрибутами - Атрибуты категорий - Форма выпуска
          { id: id(), name: translate('menu.releaseForm'), url: routerUrls[RouterNames.catalogReleaseForm] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
        ],
      },

      // Каталог - Товарные подборки - ОСП
      { id: id(), name: translate('menu.osp'), url: routerUrls[RouterNames.catalogOsp] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },

      // Каталог - Товарные подборки
      {
        id: id(),
        name: translate('menu.productGroups'),
        url: routerUrls[RouterNames.catalogProductGroups] as string,
        roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
        items: [
          // Каталог - Товарные подборки - Пользовательские группы
          // { id: id(), name: translate('menu.userGroups'), url: routerUrls[RouterNames.catalogUserGroups] as string },
          // Каталог - Товарные подборки - Ручные подборки
          {
            id: id(),
            name: translate('menu.linksBetweenProducts'),
            url: routerUrls[RouterNames.linksBetweenProducts] as string,
            roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
          },
          // Каталог - Справочники - Типы подборок
          { id: id(), name: translate('menu.namesLinksBetweenProducts'), url: routerUrls[RouterNames.namesLinksBetweenProducts] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
          // Каталог - Товарные подборки - Связи между id в PIM и id из внешних систем
          // { id: id(), name: translate('menu.connectionsBetweenIDsInPIM'), url: routerUrls[RouterNames.catalogConnectionsBetweenIDsInPIM] as string, },
        ],
      },

      // Каталог - Абстрактный товар
      { id: id(), name: translate('menu.abstractProduct'), url: routerUrls[RouterNames.catalogAbstractProducts] as string, showSeparateLine: true, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },

      // Каталог - Категории
      { id: id(), name: translate('menu.categories'), url: routerUrls[RouterNames.catalogCategories] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },

      { // Каталог - Атрибуты
        id: id(),
        name: translate('menu.managingAttributes'),
        url: routerUrls[RouterNames.catalogManagingAttributes] as string,
        roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
        items: [
          // Каталог - Управление атрибутами - Атрибуты товара
          { id: id(), name: translate('menu.categoryAttributes'), url: routerUrls[RouterNames.catalogCategoryAttributes] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },

          // Каталог - Управление атрибутами - Группы атрибутов
          { id: id(), name: translate('menu.attributeGroups'), url: routerUrls[RouterNames.catalogAttributeGroups] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
        ],
      },

      { // Каталог - Справочники
        id: id(),
        name: translate('menu.dictionaries'),
        url: routerUrls[RouterNames.dictionaries] as string,
        roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
        items: [
          // Каталог - Справочники - Внешние системы
          { id: id(), name: translate('menu.externalSystems'), url: routerUrls[RouterNames.catalogExternalSystems] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
        ],
      },
      // Каталог - Шрифты
      { id: id(), name: translate('menu.fonts'), url: routerUrls[RouterNames.catalogFonts] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
    ],
  },
  {
    id: id(),
    name: translate('menu.seo'),
    icon: 'search-circle',
    url: routerUrls[RouterNames.seo] as string,
    roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    items: [
      // SEO - SEO-фильтры
      { id: id(), name: translate('menu.filters'), url: routerUrls[RouterNames.seoFilters] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
      // SEO - SEO шаблоны
      { id: id(), name: translate('menu.templates'), url: routerUrls[RouterNames.seoTemplates] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
    ],
  },
  { // Поиск
    id: id(),
    name: translate('menu.search'),
    icon: 'search-list',
    url: routerUrls[RouterNames.autoHints] as string,
    roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    items: [
      // Поиск - Ключевые слова
      { id: id(), name: translate('menu.keywords'), url: routerUrls[RouterNames.keywords] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
      // Поиск - Автоподсказки
      { id: id(), name: translate('menu.autoHints'), url: routerUrls[RouterNames.autoHints] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
      { id: id(), name: translate('menu.synonym'), url: routerUrls[RouterNames.synonym] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
    ],
  },
  {
    id: id(),
    name: translate('menu.content'),
    icon: 'clipboard-list',
    url: routerUrls[RouterNames.contentArticles] as string,
    roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    items: [
      // Контент - Статьи
      { id: id(), name: translate('menu.articles'), url: routerUrls[RouterNames.contentArticles] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
      // Контент - Новости
      { id: id(), name: translate('menu.news'), url: routerUrls[RouterNames.contentNews] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
      // Контент - Новости
      { id: id(), name: translate('menu.promotions'), url: routerUrls[RouterNames.contentPromotions] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
      {
        id: id(),
        name: translate('menu.bannerManagement'),
        url: routerUrls[RouterNames.bannerManagement] as string,
        roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
        items: [
          { id: id(), name: translate('menu.slots'), url: routerUrls[RouterNames.contentSlots] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
          { id: id(), name: translate('menu.banners'), url: routerUrls[RouterNames.contentBanners] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
        ],
      },
      // Контент - Рекламные размещения
      { id: id(), name: translate('menu.placementTabs'), url: routerUrls[RouterNames.contentPlacementTabs] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
      // Контент - Группы товаров
      { id: id(), name: translate('menu.productCollections'), url: routerUrls[RouterNames.contentProductCollections] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
    ],
  },
  {
    id: id(),
    name: translate('menu.monetization'),
    icon: 'coins',
    url: routerUrls[RouterNames.monetizationSearchHint] as string,
    roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    items: [
      // Монетизация - подсказки на поиске
      { id: id(), name: translate('menu.searchHint'), url: routerUrls[RouterNames.monetizationSearchHint] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
      // Монетизация - поисковые запросы
      { id: id(), name: translate('menu.searchQuery'), url: routerUrls[RouterNames.monetizationSearchQuery] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
      // Монетизация - топ товаров в категории
      { id: id(), name: translate('menu.topCategoryProduct'), url: routerUrls[RouterNames.monetizationTopCategoryProduct] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
      // Монетизация - защита карточки товара
      { id: id(), name: translate('menu.productCardProtection'), url: routerUrls[RouterNames.monetizationProductCardProtection] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
    ],
  },
  {
    id: id(),
    name: translate('menu.administration'),
    icon: 'desktop-computer',
    url: routerUrls[RouterNames.administration] as string,
    roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
  },
  {
    id: id(),
    name: translate('menu.orders'),
    icon: 'clipboard-check',
    url: routerUrls[RouterNames.orderList] as string,
    roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
  },
  { // Список клиентов
    id: id(),
    name: translate('menu.clients'),
    icon: 'users',
    url: routerUrls[RouterNames.clientsList] as string,
    roles: [Roles.ROOT, Roles.ADMIN],
  },
  {
    id: id(),
    name: translate('menu.settings'),
    icon: 'cog',
    url: routerUrls[RouterNames.settings] as string,
    roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    items: [
      // Настройки - Аутентификация
      { id: id(), name: translate('menu.auth'), url: routerUrls[RouterNames.settingsAuth] as string, roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER] },
    ],
  },
];
