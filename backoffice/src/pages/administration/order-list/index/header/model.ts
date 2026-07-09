import { translate } from '@/utils/i18n';

export enum HeaderEvents {
  updateValue = 'update:value',
  export = 'export',
}

export const columns = [
  {
    id: 'id',
    label: translate('page.order-list.id'),
    visible: true,
  },
  // {
  //   id: 'number',
  //   label: translate('page.order-list.number'),
  //   visible: true,
  // },
  {
    id: 'customer',
    label: translate('page.order-list.customer'),
    visible: true,
  },
  {
    id: 'orderType',
    label: translate('page.order-list.orderType'),
    visible: true,
  },
  {
    id: 'phoneFilter',
    label: translate('page.order-list.phoneFilter'),
    visible: true,
  },
  {
    id: 'status',
    label: translate('page.order-list.statusFilter'),
    visible: true,
  },
  {
    id: 'createdAt',
    label: translate('page.order-list.createdAt'),
    visible: true,
  },
  {
    id: 'locale',
    label: translate('page.order-list.locale'),
    visible: true,
  },
  {
    id: 'priceFilter',
    label: translate('page.order-list.priceFilter'),
    visible: true,
  },
  {
    id: 'clientPlatform',
    label: translate('page.order-list.clientPlatform'),
    visible: true,
  },
  {
    id: 'storeId',
    label: translate('page.order-list.storeId'),
    visible: true,
  },
  {
    id: 'paymentStatus',
    label: translate('page.order-list.paymentStatus'),
    visible: true,
  },
  {
    id: 'oneClick',
    label: translate('page.order-list.oneClick'),
    visible: true,
  },
  {
    id: 'region',
    label: translate('page.order-list.region'),
    visible: true,
  },
  {
    id: 'cancelReasonCode',
    label: translate('page.order-list.cancelReasonCode'),
    visible: true,
  },
];
