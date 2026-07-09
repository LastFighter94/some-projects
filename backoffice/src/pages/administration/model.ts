import { Roles, RouterNames } from '@/router/model.ts';
import { translate } from '@/utils/i18n.ts';
import { DictionaryParams } from '@/components/form/select/model.ts';
import { LocaleDto } from '@/api/generated/locale';
import { OrderSearchDtoReceivingTypeEnum } from '@/api/generated/oms';

export interface ColumnItems {
  title: string,
  url: string,
  roles: Roles[],
  childrens: {
    title: string,
    url: string,
  }[]
}

const firstColumn:ColumnItems[] = [];
const secondColumn:ColumnItems[] = [
  {
    title: translate('page.administration.integration'),
    url: RouterNames.administrationPaymentServices,
    roles: [Roles.ROOT, Roles.ADMIN],
    childrens: [
      {
        title: translate('page.administration.paymentServices'),
        url: RouterNames.administrationPaymentServices,
      },
    ],
  },
  {
    title: translate('page.administration.companies'),
    url: RouterNames.administrationLegalEntites,
    roles: [Roles.ROOT, Roles.ADMIN],
    childrens: [
      {
        title: translate('page.legal-entites.title'),
        url: RouterNames.administrationLegalEntites,
      },
    ],
  },
];
const thirdColumn = [
  {
    title: translate('page.administration.orders'),
    url: RouterNames.orderList,
    roles: [Roles.ROOT, Roles.ADMIN],
    childrens: [
      {
        title: translate('page.administration.orderStatuses'),
        url: RouterNames.administrationOrderStatuses,
      },
      {
        title: translate('page.administration.statusModels'),
        url: RouterNames.administrationStatusModels,
      },
      {
        title: translate('page.administration.orderSettings'),
        url: RouterNames.administrationOrderSettings,
      },
    ],
  },
  {
    title: translate('page.administration.users'),
    url: RouterNames.usersList,
    roles: [Roles.ROOT, Roles.ADMIN, Roles.CONTACT_CENTER],
    childrens: [
      {
        title: translate('page.administration.users'),
        url: RouterNames.usersList,
      },
    ],
  },
  {
    title: translate('page.administration.delivery'),
    url: RouterNames.administrationCourierCompanies,
    roles: [Roles.ROOT, Roles.ADMIN],
    childrens: [
      {
        title: translate('page.courier-companies.title'),
        url: RouterNames.administrationCourierCompanies,
      },
    ],
  },
];

export const columns = [firstColumn, secondColumn, thirdColumn];

export const composableParams:DictionaryParams = {
  keyValue: (item) => {
    return {
      baseStoreId: (item as LocaleDto).baseStoreId.toLowerCase(),
      countryId: (item as LocaleDto).countryId.toLowerCase(),
    };
  },
};

export const statusTypeOptionsByKeys = {
  [OrderSearchDtoReceivingTypeEnum.ShipFromStore]: {
    label: 'Доставка товара со склада магазина',
    value: OrderSearchDtoReceivingTypeEnum.ShipFromStore,
  },
  [OrderSearchDtoReceivingTypeEnum.Booking]: {
    label: 'Бронирование',
    value: OrderSearchDtoReceivingTypeEnum.Booking,
  },
  [OrderSearchDtoReceivingTypeEnum.ShipToStore]: {
    label: 'Доставка товара в магазин для самовывоза',
    value: OrderSearchDtoReceivingTypeEnum.ShipToStore,
  },
};

export const statusTypeOptions = Object.values(statusTypeOptionsByKeys);
