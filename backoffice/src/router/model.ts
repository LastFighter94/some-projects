import { RouteLocationNormalizedLoaded } from 'vue-router';

export const CREATE_MODE = 'create';

export enum RouterNames {
  login = 'Login', // Авторизация
  recovery = 'Recovery', // Восстановление пароля
  home = 'Home', // Главная страница
  loyaltyRegistration = 'LoyaltyRegistration', // Регистрация в бонусной программе
  accessError = 'AccessError', // Отказано в доступе

  catalog = 'Catalog', // Каталог
  catalogProducts = 'CatalogProducts', // Товары
  catalogProductsItem = 'CatalogProductsItem', // Добавить Товар
  catalogAbstractProducts = 'CatalogAbstractProducts', // Товары
  catalogAbstractProductsItem = 'CatalogAbstractProductsItem', // Добавить Товар
  catalogCategories = 'CatalogCategories', // Категории
  catalogCategoriesItem = 'CatalogCategoriesItem', // Добавить Категорию
  catalogManagingAttributes = 'CatalogManagingAttributes', // Категории
  catalogAttributeGroups = 'CatalogAttributeGroups', // Группы атрибутов
  catalogAttributeGroupsItem = 'CatalogAttributeGroupsItem', // Группы атрибутов
  catalogCategoryAttributes = 'CatalogCategoryAttributes', // Атрибуты категорий
  catalogCategoryAttributesItem = 'CatalogCategoryAttributesItem', // Атрибуты категорий
  catalogMainProductAttributes = 'CatalogMainProductAttributes', // Атрибуты категорий
  catalogMainProductAttributesItem = 'CatalogMainProductAttributesItem', // Атрибуты категорий
  catalogReleaseForm = 'CatalogReleaseForm', // Единицы измерения
  catalogReleaseFormItem = 'CatalogReleaseFormItem', // Добавить Единицы измерения
  catalogUnitsMeasurement = 'CatalogUnitsMeasurement', // Форма выпуска
  catalogUnitsMeasurementItem = 'CatalogUnitsMeasurementItem', // Добавить Форма выпуска
  catalogExternalSystems = 'CatalogExternalSystems', // Внешние системы
  catalogExternalSystemsItem = 'CatalogExternalSystemsItem', // Добавить Внешние системы
  catalogConnectionsBetweenIDsInPIM = 'CatalogConnectionsBetweenIDsInPIM', // Связи между id в PIM и id из внешних систем
  catalogConnectionsBetweenIDsInPIMItem = 'CatalogConnectionsBetweenIDsInPIMItem', // Добавить Связи между id в PIM и id из внешних систем
  catalogProductGroups = 'CatalogProductGroups', // Группы товаров
  catalogAnatomicalTherapeuticGroup = 'CatalogAnatomicalTherapeuticGroup', // Анатомо-терапевтическая группа
  catalogAnatomicalTherapeuticGroupItem = 'CatalogAnatomicalTherapeuticGroupItem', // Добавить Анатомо-терапевтическая группа
  catalogActiveSubstance = 'CatalogActiveSubstance', // Действующее вещество
  catalogActiveSubstanceItem = 'CatalogActiveSubstanceItem', // Добавить Действующее вещество
  catalogUserGroups = 'CatalogUserGroups', // Пользовательские группы
  catalogUserGroupsItem = 'CatalogUserGroupsItem', // Добавить Пользовательские группы
  barcodes = 'Barcodes', // Штрихкоды
  barcodesItem = 'BarcodesItem', // Добавить Штрихкоды
  labels = 'Labels', // Штрихкоды
  labelsItem = 'LabelsItem', // Добавить Штрихкоды
  dictionaries = 'Dictionaries', // Справочники
  fillingProduct = 'FillingProduct', // Наполнение товара
  linksBetweenProducts = 'LinksBetweenProducts', // Связи между всеми товарами
  linksBetweenProductsItem = 'LinksBetweenProductsItem', // Добавить Связи между всеми товарами
  namesLinksBetweenProducts = 'NamesLinksBetweenProducts', // Связи между всеми товарами
  namesLinksBetweenProductsItem = 'NamesLinksBetweenProductsItem', // Добавить Связи между всеми товарами
  manufacturers = 'Manufacturers', // Производитель
  manufacturersItem = 'ManufacturersItem', // Добавить Производитель
  catalogFonts = 'CatalogFonts', // Шрифты
  catalogFontsItem = 'CatalogFontsItem', // Добавить Шрифты
  catalogBrands = 'CatalogBrands', // Бренды
  catalogBrandsItem = 'CatalogBrandsItem', // Добавить Бренды
  catalogOsp = 'CatalogOsp', // ОСП
  catalogOspItem = 'CatalogOspItem', // Добавить ОСП

  i13n = 'Internalization',
  i13nCountries = 'InternalizationCountries', // Страны
  i13nLanguages = 'InternalizationLanguages', // Языки
  i13nBaseStores = 'InternalizationBaseStores', // Базовые магазины
  i13nRegions = 'InternalizationRegions', // Регионы
  i13nCities = 'InternalizationCities', // Города
  i13nMetros = 'InternalizationMetros', // Метро
  i13nStores = 'InternalizationStores', // Склады
  i13nStoreTypes = 'InternalizationStoreTypes', // Типы складов
  i13nSchedules = 'InternalizationSchedules', // Расписание складов
  i13nSchedulesItem = 'InternalizationSchedulesItem', // Редактирование расписание складов
  i13nLocalization = 'InternalizationLocalization', // Локализация текста
  i13nLocales = 'InternalizationLocales', // Локали
  i13nPriceTypes = 'InternalizationPriceTypes', // Типы прайс-листов
  i13nStorehouseBrand = 'InternalizationStorehouseBrand', // Бренды складов
  i13nStorehouseBrandItem = 'InternalizationStorehouseBrandItem', // Редактирование бренды складов

  administration = 'Administration',
  administrationLegalEntites = 'AdministrationLegalEntites',
  administrationLegalEntitesItem = 'AdministrationLegalEntitesItem',
  administrationCourierCompanies = 'administrationCourierCompanies',
  administrationCourierCompaniesItem = 'administrationCourierCompaniesItem',
  administrationOrderSettings = 'AdministrationOrderSettings',
  administrationOrderSettingsCancelItem = 'AdministrationOrderSettingsCancelItem',
  administrationOrderSettingsExtensionItem = 'AdministrationOrderSettingsExtensionItem',
  administrationOrderSettingsNumberItem = 'AdministrationOrderSettingsNumberItem',
  administrationOrderSettingsAntifraudItem = 'AdministrationOrderSettingsAntifraudItem',
  administrationOrderStatuses = 'AdministrationOrderStatuses',
  administrationOrderStatusesItem = 'AdministrationOrderStatusesItem',
  administrationOrderList = 'AdministrationOrderList',
  orderList = 'OrderList',
  administrationOrderListItem = 'AdministrationOrderListItem',
  administrationIntegrations = 'AdministrationIntegrations',
  administrationPaymentServices = 'AdministrationPaymentServices',
  administrationPaymentServicesItem = 'AdministrationPaymentServicesItem',
  administrationStatusModels = 'AdministrationStatusModels',
  administrationStatusModelItem = 'AdministrationStatusModelItem',
  usersList = 'UsersList',
  administrationUserListItem = 'AdministrationUserListItem',

  content = 'Content',
  contentArticles = 'ContentArticles',
  contentArticlesItem = 'ContentArticlesItem',
  bannerManagement = 'BannerManagement',
  contentBanners = 'ContentBanners',
  contentBannersItem = 'ContentBannersItem',
  contentSlots = 'ContentSlots',
  contentSlotsItem = 'ContentSlotsItem',
  contentNews = 'ContentNews',
  contentNewsItem = 'ContentNewsItem',
  contentPromotions = 'ContentPromotions',
  contentPromotionsItem = 'ContentPromotionsItem',
  contentPlacementTabs = 'ContentPlacementTabs',
  contentPlacementTabsItem = 'ContentPlacementTabsItem',
  contentProductCollections = 'ContentProductCollections',
  contentProductCollectionsItem = 'ContentProductCollectionsItem',

  seo = 'Seo',
  seoFilters = 'SeoFilters',
  seoFiltersItem = 'SeoFiltersItem',
  seoTemplates = 'SeoTemplates',
  seoTemplatesItem = 'SeoTemplatesItem',

  autoHints = 'AutoHints',
  autoHintsItem = 'AutoHintsItem',
  keywords = 'Keywords',
  keywordsItem = 'KeywordsItem',
  synonym = 'Synonym',
  synonymItem = 'SynonymItem',

  monetization = 'Monetization',
  monetizationSearchQuery = 'MonetizationSearchQuery',
  monetizationSearchQueryItem = 'MonetizationSearchQueryItem',
  monetizationSearchHint = 'MonetizationSearchHint',
  monetizationSearchHintItem = 'MonetizationSearchHintItem',
  monetizationTopCategoryProduct = 'MonetizationTopCategoryProduct',
  monetizationTopCategoryProductItem = 'MonetizationTopCategoryProductItem',
  monetizationProductCardProtection = 'MonetizationProductCardProtection',
  monetizationProductCardProtectionItem = 'MonetizationProductCardProtectionItem',

  clientsList = 'ClientsList',
  clientsListItem = 'ClientsListItem',

  settings = 'Settings',
  settingsAuth = 'SettingsAuth',
}

export type TitleFn = (route: RouteLocationNormalizedLoaded) => string

export type RouterUrls = { [key in RouterNames]?: string }

export enum Roles {
  ROOT = 'ROOT',
  ADMIN = 'ADMIN',
  CONTENT_MANAGER = 'CONTENT_MANAGER',
  CONTACT_CENTER = 'CONTACT_CENTER',
}
