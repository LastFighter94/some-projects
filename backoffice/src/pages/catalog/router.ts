import { RouteRecordRaw } from 'vue-router';
import { CREATE_MODE, Roles, RouterNames, RouterUrls } from '@/router/model.ts';
import { translate } from '@/utils/i18n.ts';
import CatalogProductsPage from '@/pages/catalog/products/index/index.vue';
import catalogProductsItem from '@/pages/catalog/products/item/index.vue';
import catalogAbstractProducts from '@/pages/catalog/abstract-product/index/index.vue';
import catalogAbstractProductsItem from '@/pages/catalog/abstract-product/item/index.vue';
import barcodesPage from '@/pages/catalog/barcodes/index/index.vue';
import barcodesItem from '@/pages/catalog/barcodes/item/index.vue';
import labelsPage from '@/pages/catalog/labels/index/index.vue';
import labelsItem from '@/pages/catalog/labels/item/index.vue';
import manufacturersPage from '@/pages/catalog/manufacturers/index/index.vue';
import manufacturersItem from '@/pages/catalog/manufacturers/item/index.vue';
import brandsPage from '@/pages/catalog/brands/index/index.vue';
import brandsItem from '@/pages/catalog/brands/item/index.vue';
import catalogReleaseForm from '@/pages/catalog/release-form/index/index.vue';
import catalogReleaseFormItem from '@/pages/catalog/release-form/item/index.vue';
import catalogUnitsMeasurement from '@/pages/catalog/units-measurement/index/index.vue';
import catalogUnitsMeasurementItem from '@/pages/catalog/units-measurement/item/index.vue';
import catalogAnatomicalTherapeuticGroup from '@/pages/catalog/anatomical-therapeutic-group/index/index.vue';
import catalogAnatomicalTherapeuticGroupItem from '@/pages/catalog/anatomical-therapeutic-group/item/index.vue';
import catalogActiveSubstance from '@/pages/catalog/active-substance/index/index.vue';
import catalogActiveSubstanceItem from '@/pages/catalog/active-substance/item/index.vue';
import catalogUserGroups from '@/pages/catalog/user-groups/index/index.vue';
import catalogUserGroupsItem from '@/pages/catalog/user-groups/item/index.vue';
import catalogOsp from '@/pages/catalog/osp/index/index.vue';
import catalogOspItem from '@/pages/catalog/osp/item/index.vue';
import catalogConnectionsBetweenIDsInPIM from '@/pages/catalog/connections-between-ids-in-pim/index/index.vue';
import catalogConnectionsBetweenIDsInPIMItem from '@/pages/catalog/connections-between-ids-in-pim/item/index.vue';
import catalogAttributeGroups from '@/pages/catalog/attribute-groups/index/index.vue';
import catalogAttributeGroupsItem from '@/pages/catalog/attribute-groups/item/index.vue';
import catalogCategories from '@/pages/catalog/categories/index/index.vue';
import catalogCategoriesItem from '@/pages/catalog/categories/item/index.vue';
import catalogCategoryAttributes from '@/pages/catalog/category-attributes/index/index.vue';
import catalogCategoryAttributesItem from '@/pages/catalog/category-attributes/item/index.vue';
import catalogExternalSystems from '@/pages/catalog/external-systems/index/index.vue';
import catalogExternalSystemsItem from '@/pages/catalog/external-systems/item/index.vue';
import catalogMainProductAttributes from '@/pages/catalog/product-attributes/index/index.vue';
import catalogMainProductAttributesItem from '@/pages/catalog/product-attributes/item/index.vue';
import linksBetweenProducts from '@/pages/catalog/links-between-products/index/index.vue';
import linksBetweenProductsItem from '@/pages/catalog/links-between-products/item/index.vue';
import namesLinksBetweenProducts from '@/pages/catalog/names-links-between-products/index/index.vue';
import namesLinksBetweenProductsItem from '@/pages/catalog/names-links-between-products/item/index.vue';
import catalogFonts from '@/pages/catalog/fonts/index/index.vue';
import catalogFontsItem from '@/pages/catalog/fonts/item/index.vue';

export const routerUrls: RouterUrls = {
  // Каталог
  [RouterNames.catalog]: '/catalog',
  // Каталог - Товары
  [RouterNames.catalogProducts]: '/catalog/products',
  [RouterNames.catalogProductsItem]: '/catalog/products/:id',
  // Каталог - Абстрактные продукты
  [RouterNames.catalogAbstractProducts]: '/catalog/abstract-products',
  [RouterNames.catalogAbstractProductsItem]: '/catalog/abstract-products/:id',

  // Каталог - Наполнение товара
  [RouterNames.fillingProduct]: '/catalog/filling-product',
  // Каталог - Наполнение товара - Штрихкоды
  [RouterNames.barcodes]: '/catalog/filling-product/barcodes',
  [RouterNames.barcodesItem]: '/catalog/filling-product/barcodes/:id',
  // Каталог - Наполнение товара - Лейблы
  [RouterNames.labels]: '/catalog/filling-product/labels',
  [RouterNames.labelsItem]: '/catalog/filling-product/labels/:id',
  // Каталог - Наполнение товара - Производитель
  [RouterNames.manufacturers]: '/catalog/filling-product/manufacturers',
  [RouterNames.manufacturersItem]: '/catalog/filling-product/manufacturers/:id',
  // Каталог - Наполнение товара - Бренды
  [RouterNames.catalogBrands]: '/catalog/filling-product/brands',
  [RouterNames.catalogBrandsItem]: '/catalog/filling-product/brands/:id',
  // Каталог - Наполнение товара - Форма выпуска
  [RouterNames.catalogReleaseForm]: '/catalog/filling-product/release-form',
  [RouterNames.catalogReleaseFormItem]: '/catalog/filling-product/release-form/:id',
  // Каталог - Наполнение товара - Атрибуты категорий - Единицы измерения
  [RouterNames.catalogUnitsMeasurement]: '/catalog/filling-product/units-measurement',
  [RouterNames.catalogUnitsMeasurementItem]: '/catalog/filling-product/units-measurement/:id',
  // Каталог - Наполнение товара - Анатомо-терапевтическая группа (АТХ)
  [RouterNames.catalogAnatomicalTherapeuticGroup]: '/catalog/filling-product/anatomical-therapeutic-group',
  [RouterNames.catalogAnatomicalTherapeuticGroupItem]: '/catalog/filling-product/anatomical-therapeutic-group/:id',
  // Каталог - Наполнение товара - Действующее вещество (МНН)
  [RouterNames.catalogActiveSubstance]: '/catalog/filling-product/active-substance',
  [RouterNames.catalogActiveSubstanceItem]: '/catalog/filling-product/active-substance/:id',

  // Каталог - Категории
  [RouterNames.catalogCategories]: '/catalog/categories',
  [RouterNames.catalogCategoriesItem]: '/catalog/categories/:id',
  // Каталог - Управление атрибутами
  [RouterNames.catalogManagingAttributes]: '/catalog/managing-attributes',
  // Каталог - Группы атрибутов
  [RouterNames.catalogAttributeGroups]: '/catalog/managing-attributes/attribute-groups',
  [RouterNames.catalogAttributeGroupsItem]: '/catalog/managing-attributes/attribute-groups/:id',
  // Каталог - Группы атрибутов - Атрибуты категорий
  [RouterNames.catalogCategoryAttributes]: '/catalog/managing-attributes/category-attributes',
  [RouterNames.catalogCategoryAttributesItem]: '/catalog/managing-attributes/category-attributes/:id',
  [RouterNames.catalogMainProductAttributes]: '/catalog/managing-attributes/main-product-attributes',
  [RouterNames.catalogMainProductAttributesItem]: '/catalog/managing-attributes/main-product-attributes/:id',

  // Каталог - ОСП
  [RouterNames.catalogOsp]: '/catalog/osp',
  [RouterNames.catalogOspItem]: '/catalog/osp/:id',

  // Каталог - Товарные подборки
  [RouterNames.catalogProductGroups]: '/catalog/product-groups',
  // Каталог - Товарные подборки - Пользовательские группы
  [RouterNames.catalogUserGroups]: '/catalog/product-groups/user-groups',
  [RouterNames.catalogUserGroupsItem]: '/catalog/product-groups/user-groups/:id',
  // Каталог - Товарные подборки - Связи между id в PIM и id из внешних систем
  [RouterNames.catalogConnectionsBetweenIDsInPIM]: '/catalog/product-groups/connections-between-ids-in-pim',
  [RouterNames.catalogConnectionsBetweenIDsInPIMItem]: '/catalog/product-groups/connections-between-ids-in-pim/:id',
  // Каталог - Товарные подборки - Связи между всеми товарами
  [RouterNames.linksBetweenProducts]: '/catalog/product-groups/links-between-products',
  [RouterNames.linksBetweenProductsItem]: '/catalog/product-groups/links-between-products/:id',
  // Каталог - Товарные подборки - Название связей между всеми товарами
  [RouterNames.namesLinksBetweenProducts]: '/catalog/product-groups/names-links-between-products',
  [RouterNames.namesLinksBetweenProductsItem]: '/catalog/product-groups/names-links-between-products/:id',

  // Каталог - Справочники
  [RouterNames.dictionaries]: '/catalog/dictionaries',
  // Каталог - Справочники - Внешние системы
  [RouterNames.catalogExternalSystems]: '/catalog/dictionaries/external-systems',
  [RouterNames.catalogExternalSystemsItem]: '/catalog/dictionaries/external-systems/:id',
  // Каталог - Шрифты
  [RouterNames.catalogFonts]: '/catalog/fonts',
  [RouterNames.catalogFontsItem]: '/catalog/fonts/:id',
};

export const routes: Array<RouteRecordRaw> = [
  { // Каталог - Товары
    path: routerUrls[RouterNames.catalogProducts] as string,
    name: RouterNames.catalogProducts,
    // component: () => import('@/pages/catalog/products/index/index.vue'),
    component: CatalogProductsPage,
    meta: {
      title: translate('page.catalog-products.products'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Каталог - Товары - Создание и Редактирование
    path: routerUrls[RouterNames.catalogProductsItem] as string,
    name: RouterNames.catalogProductsItem,
    // component: () => import('@/pages/catalog/products/item/index.vue'),
    component: catalogProductsItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.catalog-products-add.createTitle') : translate('page.catalog-products-add.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },

  { // Каталог - Абстрактные товары
    path: routerUrls[RouterNames.catalogAbstractProducts] as string,
    name: RouterNames.catalogAbstractProducts,
    // component: () => import('@/pages/catalog/abstract-product/index/index.vue'),
    component: catalogAbstractProducts,
    meta: {
      title: translate('page.abstract-product.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Каталог - Абстрактные товары - Создание и Редактирование
    path: routerUrls[RouterNames.catalogAbstractProductsItem] as string,
    name: RouterNames.catalogAbstractProductsItem,
    // component: () => import('@/pages/catalog/abstract-product/item/index.vue'),
    component: catalogAbstractProductsItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.abstract-product-item.createTitle') : translate('page.abstract-product-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },

  { // Каталог - Наполнение - Штрихкокды
    path: routerUrls[RouterNames.barcodes] as string,
    name: RouterNames.barcodes,
    meta: {
      title: translate('page.barcodes.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/catalog/barcodes/index/index.vue'),
    component: barcodesPage,
  },
  { // Каталог - Наполнение - Штрихкокды - Создание и Редактирование
    path: routerUrls[RouterNames.barcodesItem] as string,
    name: RouterNames.barcodesItem,
    // component: () => import('@/pages/catalog/barcodes/item/index.vue'),
    component: barcodesItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.barcodes-item.createTitle') : translate('page.barcodes-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Каталог - Наполнение - Лейблы
    path: routerUrls[RouterNames.labels] as string,
    name: RouterNames.labels,
    meta: {
      title: translate('page.labels.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/catalog/labels/index/index.vue'),
    component: labelsPage,
  },
  { // Каталог - Наполнение - Лейблы - Создание и Редактирование
    path: routerUrls[RouterNames.labelsItem] as string,
    name: RouterNames.labelsItem,
    // component: () => import('@/pages/catalog/labels/item/index.vue'),
    component: labelsItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.labels-item.createTitle') : translate('page.labels-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Каталог - Наполнение - Производитель
    path: routerUrls[RouterNames.manufacturers] as string,
    name: RouterNames.manufacturers,
    meta: {
      title: translate('page.manufacturers.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/catalog/labels/index/index.vue'),
    component: manufacturersPage,
  },
  { // Каталог - Наполнение - Производитель - Создание и Редактирование
    path: routerUrls[RouterNames.manufacturersItem] as string,
    name: RouterNames.manufacturersItem,
    // component: () => import('@/pages/catalog/labels/item/index.vue'),
    component: manufacturersItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.manufacturers-item.createTitle') : translate('page.manufacturers-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Каталог - Наполнение - Бренды
    path: routerUrls[RouterNames.catalogBrands] as string,
    name: RouterNames.catalogBrands,
    meta: {
      title: translate('page.brands.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    component: brandsPage,
  },
  { // Каталог - Наполнение - Бренды - Создание и Редактирование
    path: routerUrls[RouterNames.catalogBrandsItem] as string,
    name: RouterNames.catalogBrandsItem,
    component: brandsItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.brands-item.createTitle') : translate('page.brands-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Каталог - Наполнение - Форма выпуска
    path: routerUrls[RouterNames.catalogReleaseForm] as string,
    name: RouterNames.catalogReleaseForm,
    meta: {
      title: translate('page.catalog-release-form.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/catalog/release-form/index/index.vue'),
    component: catalogReleaseForm,
  },
  { // Каталог - Наполнение - Форма выпуска - Создание и Редактирование
    path: routerUrls[RouterNames.catalogReleaseFormItem] as string,
    name: RouterNames.catalogReleaseFormItem,
    // component: () => import('@/pages/catalog/release-form/item/index.vue'),
    component: catalogReleaseFormItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.catalog-release-form-item.createTitle') : translate('page.catalog-release-form-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },

  { // Каталог - Наполнение - Единицы измерения
    path: routerUrls[RouterNames.catalogUnitsMeasurement] as string,
    name: RouterNames.catalogUnitsMeasurement,
    meta: {
      title: translate('page.catalog-units-measurement.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/catalog/units-measurement/index/index.vue'),
    component: catalogUnitsMeasurement,
  },
  { // Каталог - Наполнение - Единицы измерения - Создание и Редактирование
    path: routerUrls[RouterNames.catalogUnitsMeasurementItem] as string,
    name: RouterNames.catalogUnitsMeasurementItem,
    // component: () => import('@/pages/catalog/units-measurement/item/index.vue'),
    component: catalogUnitsMeasurementItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.catalog-units-measurement-add.createTitle') : translate('page.catalog-units-measurement-add.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },

  { // Каталог - Наполнение - Анатомо-терапевтическая группа (АТХ)
    path: routerUrls[RouterNames.catalogAnatomicalTherapeuticGroup] as string,
    name: RouterNames.catalogAnatomicalTherapeuticGroup,
    meta: {
      title: translate('page.anatomical-therapeutic-group.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/catalog/anatomical-therapeutic-group/index/index.vue'),
    component: catalogAnatomicalTherapeuticGroup,
  },
  { // Каталог - Наполнение - Анатомо-терапевтическая группа (АТХ) - Создание и Редактирование
    path: routerUrls[RouterNames.catalogAnatomicalTherapeuticGroupItem] as string,
    name: RouterNames.catalogAnatomicalTherapeuticGroupItem,
    // component: () => import('@/pages/catalog/anatomical-therapeutic-group/item/index.vue'),
    component: catalogAnatomicalTherapeuticGroupItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.anatomical-therapeutic-group.createTitle') : translate('page.anatomical-therapeutic-group.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },

  { // Каталог - Наполнение - Действующее вещество (МНН)
    path: routerUrls[RouterNames.catalogActiveSubstance] as string,
    name: RouterNames.catalogActiveSubstance,
    meta: {
      title: translate('page.active-substance.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/catalog/active-substance/index/index.vue'),
    component: catalogActiveSubstance,
  },
  { // Каталог - Наполнение - Действующее вещество (МНН) - Создание и Редактирование
    path: routerUrls[RouterNames.catalogActiveSubstanceItem] as string,
    name: RouterNames.catalogActiveSubstanceItem,
    // component: () => import('@/pages/catalog/active-substance/item/index.vue'),
    component: catalogActiveSubstanceItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.active-substance-item.createTitle') : translate('page.active-substance-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },

  { // Каталог - Группы товаров - Пользовательские группы
    path: routerUrls[RouterNames.catalogUserGroups] as string,
    name: RouterNames.catalogUserGroups,
    meta: {
      title: translate('page.user-groups.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/catalog/user-groups/index/index.vue'),
    component: catalogUserGroups,
  },
  { // Каталог - Группы товаров - Пользовательские группы - Создание и Редактирование
    path: routerUrls[RouterNames.catalogUserGroupsItem] as string,
    name: RouterNames.catalogUserGroupsItem,
    // component: () => import('@/pages/catalog/user-groups/item/index.vue'),
    component: catalogUserGroupsItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.user-groups.createTitle') : translate('page.user-groups.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },

  { // Каталог - Группы товаров - ОСП
    path: routerUrls[RouterNames.catalogOsp] as string,
    name: RouterNames.catalogOsp,
    meta: {
      title: translate('page.osp.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    component: catalogOsp,
  },
  { // Каталог - Группы товаров - ОСП - Создание и Редактирование
    path: routerUrls[RouterNames.catalogOspItem] as string,
    name: RouterNames.catalogOspItem,
    component: catalogOspItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.osp-item.createTitle') : translate('page.osp-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },

  { // Каталог - Группы товаров - Связи между всеми товарами
    path: routerUrls[RouterNames.linksBetweenProducts] as string,
    name: RouterNames.linksBetweenProducts,
    meta: {
      title: translate('page.links-between-products.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/catalog/links-between-products/index/index.vue'),
    component: linksBetweenProducts,
  },
  { // Каталог - Группы товаров - Связи между всеми товарами - Создание и Редактирование
    path: routerUrls[RouterNames.linksBetweenProductsItem] as string,
    name: RouterNames.linksBetweenProductsItem,
    // component: () => import('@/pages/catalog/links-between-products/item/index.vue'),
    component: linksBetweenProductsItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.links-between-products.createTitle') : translate('page.links-between-products.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },

  { // Каталог - Группы товаров - Связи между id в PIM и id из внешних систем
    path: routerUrls[RouterNames.catalogConnectionsBetweenIDsInPIM] as string,
    name: RouterNames.catalogConnectionsBetweenIDsInPIM,
    meta: {
      title: translate('page.connections-between-ids-in-pim.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/catalog/connections-between-ids-in-pim/index/index.vue'),
    component: catalogConnectionsBetweenIDsInPIM,
  },
  { // Каталог - Группы товаров - Связи между id в PIM и id из внешних систем - Создание и Редактирование
    path: routerUrls[RouterNames.catalogConnectionsBetweenIDsInPIMItem] as string,
    name: RouterNames.catalogConnectionsBetweenIDsInPIMItem,
    // component: () => import('@/pages/catalog/connections-between-ids-in-pim/item/index.vue'),
    component: catalogConnectionsBetweenIDsInPIMItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.connections-between-ids-in-pim-item.createTitle') : translate('page.connections-between-ids-in-pim-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },

  { // Каталог - Группы атрибутов
    path: routerUrls[RouterNames.catalogAttributeGroups] as string,
    name: RouterNames.catalogAttributeGroups,
    // component: () => import('@/pages/catalog/attribute-groups/index/index.vue'),
    component: catalogAttributeGroups,
    meta: {
      title: translate('page.attribute-groups.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Каталог - Группы атрибутов - Создание и Редактирование
    path: routerUrls[RouterNames.catalogAttributeGroupsItem] as string,
    name: RouterNames.catalogAttributeGroupsItem,
    // component: () => import('@/pages/catalog/attribute-groups/item/index.vue'),
    component: catalogAttributeGroupsItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.attribute-groups-item.createTitle') : translate('page.attribute-groups-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },

  { // Каталог - Категории
    path: routerUrls[RouterNames.catalogCategories] as string,
    name: RouterNames.catalogCategories,
    // component: () => import('@/pages/catalog/categories/index/index.vue'),
    component: catalogCategories,
    meta: {
      title: translate('page.catalog-categories.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Каталог - Категории - Создание и Редактирование
    path: routerUrls[RouterNames.catalogCategoriesItem] as string,
    name: RouterNames.catalogCategoriesItem,
    // component: () => import('@/pages/catalog/categories/item/index.vue'),
    component: catalogCategoriesItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.catalog-categories-add.createTitle') : translate('page.catalog-categories-add.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },

  { // Каталог - Атрибуты категории
    path: routerUrls[RouterNames.catalogCategoryAttributes] as string,
    name: RouterNames.catalogCategoryAttributes,
    meta: {
      title: translate('page.category-attributes.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/catalog/category-attributes/index/index.vue'),
    component: catalogCategoryAttributes,
  },
  { // Каталог - Атрибуты категории - Создание и Редактирование
    path: routerUrls[RouterNames.catalogCategoryAttributesItem] as string,
    name: RouterNames.catalogCategoryAttributesItem,
    // component: () => import('@/pages/catalog/category-attributes/item/index.vue'),
    component: catalogCategoryAttributesItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.category-attributes-item.createTitle') : translate('page.category-attributes-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },

  { // Каталог - Внешние системы
    path: routerUrls[RouterNames.catalogExternalSystems] as string,
    name: RouterNames.catalogExternalSystems,
    meta: {
      title: translate('page.external-systems.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/catalog/external-systems/index/index.vue'),
    component: catalogExternalSystems,
  },
  { // Каталог - Внешние системы - Создание и Редактирование
    path: routerUrls[RouterNames.catalogExternalSystemsItem] as string,
    name: RouterNames.catalogExternalSystemsItem,
    // component: () => import('@/pages/catalog/external-systems/item/index.vue'),
    component: catalogExternalSystemsItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.external-systems-item.createTitle') : translate('page.external-systems-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },

  { // Каталог - Название связей
    path: routerUrls[RouterNames.namesLinksBetweenProducts] as string,
    name: RouterNames.namesLinksBetweenProducts,
    meta: {
      title: translate('page.names-links-between-products.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/catalog/names-links-between-products/index/index.vue'),
    component: namesLinksBetweenProducts,
  },
  { // Каталог - Название связей - Создание и Редактирование
    path: routerUrls[RouterNames.namesLinksBetweenProductsItem] as string,
    name: RouterNames.namesLinksBetweenProductsItem,
    // component: () => import('@/pages/catalog/names-links-between-products/item/index.vue'),
    component: namesLinksBetweenProductsItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.links-between-products.createTitle') : translate('page.links-between-products.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },

  { // Каталог - Атрибуты товара
    path: routerUrls[RouterNames.catalogMainProductAttributes] as string,
    name: RouterNames.catalogMainProductAttributes,
    meta: {
      title: translate('page.main-product-attributes.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/catalog/product-attributes/index/index.vue'),
    component: catalogMainProductAttributes,
  },
  { // Каталог - Атрибуты товара - Создание и Редактирование
    path: routerUrls[RouterNames.catalogMainProductAttributesItem] as string,
    name: RouterNames.catalogMainProductAttributesItem,
    // component: () => import('@/pages/catalog/product-attributes/item/index.vue'),
    component: catalogMainProductAttributesItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.main-product-attributes-item.createTitle') : translate('page.main-product-attributes-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
  { // Каталог - Ширфты
    path: routerUrls[RouterNames.catalogFonts] as string,
    name: RouterNames.catalogFonts,
    meta: {
      title: translate('page.fonts.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
    // component: () => import('@/pages/catalog/fonts/index/index.vue'),
    component: catalogFonts,
  },
  { // Каталог - Ширфты - Создание и Редактирование
    path: routerUrls[RouterNames.catalogFontsItem] as string,
    name: RouterNames.catalogFontsItem,
    // component: () => import('@/pages/catalog/fonts/item/index.vue'),
    component: catalogFontsItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.fonts-item.createTitle') : translate('page.fonts-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTENT_MANAGER],
    },
  },
];
