import { RouteRecordRaw } from 'vue-router';
import { CREATE_MODE, Roles, RouterNames, RouterUrls } from '@/router/model.ts';
import { translate } from '@/utils/i18n.ts';

import AdministrationPage from '@/pages/administration/index.vue';
import AdministrationLegalEntitesPage from '@/pages/administration/legal-entities/index/index.vue';
import AdministrationLegalEntitesItem from '@/pages/administration/legal-entities/item/index.vue';
import administrationCourierCompaniesPage from '@/pages/administration/courier-companies/index/index.vue';
import administrationCourierCompaniesItem from '@/pages/administration/courier-companies/item/index.vue';
import AdministrationOrderSettins from '@/pages/administration/order-settings/index/index.vue';
import AdministrationOrderSettingsCancelItem from '@/pages/administration/order-settings/cancel/index.vue';
import AdministrationOrderSettingsExtensionItem from '@/pages/administration/order-settings/extension/index.vue';
import AdministrationOrderSettingsAntifraudItem from '@/pages/administration/order-settings/antifraud/index.vue';
import AdministrationOrderSettingsNumberItem from '@/pages/administration/order-settings/number/index.vue';
import AdministrationOrderStatusesPage from '@/pages/administration/order-statuses/index/index.vue';
import AdministrationOrderStatusesItem from '@/pages/administration/order-statuses/item/index.vue';
import AdministrationOrderListPage from '@/pages/administration/order-list/index/index.vue';
import AdministrationOrderListPageItem from '@/pages/administration/order-list/item/index.vue';
import AdministrationPaymentServicesPage from '@/pages/administration/payment-services/index/index.vue';
import AdministrationPaymentServicesPageItem from '@/pages/administration/payment-services/item/index.vue';
import AdministrationStatusModelsPage from '@/pages/administration/status-models/index/index.vue';
import AdministrationStatusModelsPageItem from '@/pages/administration/status-models/item/index.vue';
import AdministrationUsersList from '@/pages/administration/users-list/index/index.vue';
import AdministrationUsersListItem from '@/pages/administration/users-list/item/index.vue';
import AdministrationClientsList from '@/pages/administration/clients/index/index.vue';
import AdministrationClientsListItem from '@/pages/administration/clients/item/index.vue';

export const routerUrls: RouterUrls = {
  [RouterNames.administration]: '/configuration',
  [RouterNames.administrationLegalEntites]: '/configuration/legal-entites',
  [RouterNames.administrationLegalEntitesItem]: '/configuration/legal-entites/:id',
  [RouterNames.administrationCourierCompanies]: '/configuration/courier-companies',
  [RouterNames.administrationCourierCompaniesItem]: '/configuration/courier-companies/:id',
  [RouterNames.administrationOrderSettings]: '/configuration/order-settings',
  [RouterNames.administrationOrderSettingsCancelItem]: '/configuration/order-settings/cancel/:id',
  [RouterNames.administrationOrderSettingsExtensionItem]: '/configuration/order-settings/extension/:id',
  [RouterNames.administrationOrderSettingsNumberItem]: '/configuration/order-settings/number/:id',
  [RouterNames.administrationOrderSettingsAntifraudItem]: '/configuration/order-settings/antifraud/:id',
  [RouterNames.administrationOrderStatuses]: '/configuration/order-statuses',
  [RouterNames.administrationOrderStatusesItem]: '/configuration/order-statuses/:id',
  [RouterNames.administrationOrderList]: '/configuration/order-list',
  [RouterNames.orderList]: '/order-list',
  [RouterNames.administrationOrderListItem]: '/order-list/:id',
  [RouterNames.administrationStatusModels]: '/configuration/status-models/',
  [RouterNames.administrationStatusModelItem]: '/configuration/status-models/:id',
  [RouterNames.administrationPaymentServices]: '/configuration/payment-services',
  [RouterNames.administrationPaymentServicesItem]: '/configuration/payment-services/:id',
  [RouterNames.usersList]: '/configuration/users-list',
  [RouterNames.administrationUserListItem]: '/configuration/users-list/:id',
  [RouterNames.clientsList]: '/clients-list',
  [RouterNames.clientsListItem]: '/clients-list/:id',
};

export const routes: Array<RouteRecordRaw> = [
  { // Администрирование
    path: routerUrls[RouterNames.administration] as string,
    name: RouterNames.administration,
    // component: () => import('@/pages/administration/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
    },
    component: AdministrationPage,
  },
  { // Администрирование - Юр лица
    path: routerUrls[RouterNames.administrationLegalEntites] as string,
    name: RouterNames.administrationLegalEntites,
    // component: () => import('@/pages/administration/legal-entities/index/index.vue'),
    meta: {
      title: translate('page.legal-entites.title'),
      roles: [Roles.ROOT, Roles.ADMIN],
    },
    component: AdministrationLegalEntitesPage,
  },
  { // Администрирование - Юр лица - Создание и Редактирование
    path: routerUrls[RouterNames.administrationLegalEntitesItem] as string,
    name: RouterNames.administrationLegalEntitesItem,
    // component: () => import('@/pages/administration/legal-entities/item/index.vue'),
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.legal-entites-item.createTitle') : translate('page.legal-entites-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN],
    },
    component: AdministrationLegalEntitesItem,
  },
  { // Администрирование - Курьерские компании
    path: routerUrls[RouterNames.administrationCourierCompanies] as string,
    name: RouterNames.administrationCourierCompanies,
    // component: () => import('@/pages/administration/courier-companies/index/index.vue'),
    meta: {
      title: translate('page.courier-companies.title'),
      roles: [Roles.ROOT, Roles.ADMIN],
    },
    component: administrationCourierCompaniesPage,
  },
  { // Администрирование - Курьерские компании - Создание и Редактирование
    path: routerUrls[RouterNames.administrationCourierCompaniesItem] as string,
    name: RouterNames.administrationCourierCompaniesItem,
    // component: () => import('@/pages/administration/courier-companies/item/index.vue'),
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.courier-companies-item.createTitle') : translate('page.courier-companies-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN],
    },
    component: administrationCourierCompaniesItem,
  },
  { // Администрирование - Заказы - Настройки заказа
    path: routerUrls[RouterNames.administrationOrderSettings] as string,
    name: RouterNames.administrationOrderSettings,
    // component: () => import('@/pages/administration/order-settings/index/index.vue'),
    meta: {
      title: translate('page.order-settings.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
    },
    component: AdministrationOrderSettins,
  },
  { // Администрирование - Заказы - Настройки заказа - Отмена заказа
    path: routerUrls[RouterNames.administrationOrderSettingsCancelItem] as string,
    name: RouterNames.administrationOrderSettingsCancelItem,
    // component: () => import('@/pages/administration/order-settings/cancel/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
    },
    component: AdministrationOrderSettingsCancelItem,
  },
  { // Администрирование - Заказы - Настройки заказа - Настройка номера заказа
    path: routerUrls[RouterNames.administrationOrderSettingsNumberItem] as string,
    name: RouterNames.administrationOrderSettingsNumberItem,
    // component: () => import('@/pages/administration/order-settings/number/index.vue'),
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.order-settings-number.createTitle') : translate('page.order-settings-number.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
    },
    component: AdministrationOrderSettingsNumberItem,
  },
  { // Администрирование - Заказы - Настройки заказа - Продление заказа
    path: routerUrls[RouterNames.administrationOrderSettingsExtensionItem] as string,
    name: RouterNames.administrationOrderSettingsExtensionItem,
    // component: () => import('@/pages/administration/order-settings/extension/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
    },
    component: AdministrationOrderSettingsExtensionItem,
  },
  { // Администрирование - Заказы - Настройки заказа - Антифрод
    path: routerUrls[RouterNames.administrationOrderSettingsAntifraudItem] as string,
    name: RouterNames.administrationOrderSettingsAntifraudItem,
    // component: () => import('@/pages/administration/order-settings/antifraud/index.vue'),
    meta: {
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
    },
    component: AdministrationOrderSettingsAntifraudItem,
  },
  { // Администрирование - Заказы - Статусы заказа
    path: routerUrls[RouterNames.administrationOrderStatuses] as string,
    name: RouterNames.administrationOrderStatuses,
    meta: {
      title: translate('page.order-statuses.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
    },
    // component: () => import('@/pages/administration/order-statuses/index/index.vue'),
    component: AdministrationOrderStatusesPage,
  },
  { // Администрирование - Заказы - Статусы заказа
    path: routerUrls[RouterNames.administrationOrderStatusesItem] as string,
    name: RouterNames.administrationOrderStatusesItem,
    // component: () => import('@/pages/administration/order-statuses/item/index.vue'),
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.order-statuses-item.createTitle') : translate('page.order-statuses-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
    },
    component: AdministrationOrderStatusesItem,
  },

  { // Администрирование - Статусная модель
    path: routerUrls[RouterNames.administrationStatusModels] as string,
    name: RouterNames.administrationStatusModels,
    component: AdministrationStatusModelsPage,
    meta: {
      title: translate('page.status-models.title'),
      roles: [Roles.ROOT, Roles.ADMIN],
    },
  },
  { // Администрирование - Статусная модель - Редактирование
    path: routerUrls[RouterNames.administrationStatusModelItem] as string,
    name: RouterNames.administrationStatusModelItem,
    component: AdministrationStatusModelsPageItem,
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.status-model-item.createTitle') : translate('page.status-model-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN],
    },
  },

  { // Администрирование - Заказы - Список заказов
    path: routerUrls[RouterNames.orderList] as string,
    name: RouterNames.orderList,
    meta: {
      title: translate('page.order-list.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
    },
    alias: [routerUrls[RouterNames.administrationOrderList] as string],
    // component: () => import('@/pages/administration/order-list/index/index.vue'),
    component: AdministrationOrderListPage,
  },
  { // Администрирование - Заказы - Список заказов - Заказ
    path: routerUrls[RouterNames.administrationOrderListItem] as string,
    name: RouterNames.administrationOrderListItem,
    meta: {
      title: translate('page.order-list-item.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
    },
    // component: () => import('@/pages/administration/order-list/item/index.vue'),
    component: AdministrationOrderListPageItem,
  },
  { // Администрирование - Интеграции - Платежные сервисы
    path: routerUrls[RouterNames.administrationPaymentServices] as string,
    name: RouterNames.administrationPaymentServices,
    // component: () => import('@/pages/administration/payment-services/index/index.vue'),
    meta: {
      title: translate('page.payment-services.title'),
      roles: [Roles.ROOT, Roles.ADMIN],
    },
    component: AdministrationPaymentServicesPage,
  },
  { // Администрирование - Интеграции - Платежные сервисы - Платежный сервис
    path: routerUrls[RouterNames.administrationPaymentServicesItem] as string,
    name: RouterNames.administrationPaymentServicesItem,
    // component: () => import('@/pages/administration/payment-services/item/index.vue'),
    meta: {
      title: (route) => {
        return route.params.id === CREATE_MODE
          ? translate('page.payment-services-item.createTitle') : translate('page.payment-services-item.editTitle');
      },
      roles: [Roles.ROOT, Roles.ADMIN],
    },
    component: AdministrationPaymentServicesPageItem,
  },

  { // Администрирование - Пользователи - Пользователи
    path: routerUrls[RouterNames.usersList] as string,
    name: RouterNames.usersList,
    meta: {
      title: translate('page.administration.users'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
    },
    // component: () => import('@/pages/administration/order-list/index/index.vue'),
    component: AdministrationUsersList,
  },

  { // Администрирование - Пользователи - Пользователь
    path: routerUrls[RouterNames.administrationUserListItem] as string,
    name: RouterNames.administrationUserListItem,
    meta: {
      title: (route) => (route.path.includes('/create')
        ? translate('page.administration.addUsers')
        : translate('page.administration.editUser')),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
    },
    // component: () => import('@/pages/administration/order-list/index/index.vue'),
    component: AdministrationUsersListItem,
  },

  { // Администрирование - Список клиентов
    path: routerUrls[RouterNames.clientsList] as string,
    name: RouterNames.clientsList,
    meta: {
      title: translate('page.clients-list.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
    },
    // component: () => import('@/pages/administration/clients/index/index.vue'),
    component: AdministrationClientsList,
  },

  { // Администрирование - Список клиентов - Клиент
    path: routerUrls[RouterNames.clientsListItem] as string,
    name: RouterNames.clientsListItem,
    meta: {
      title: translate('page.clients-list-item.title'),
      roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
    },
    // component: () => import('@/pages/administration/clients/index/index.vue'),
    component: AdministrationClientsListItem,
  },
];
