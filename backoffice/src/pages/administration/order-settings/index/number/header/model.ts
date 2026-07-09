import { translate } from '@/utils/i18n';

export enum HeaderEvents {
  updateValue = 'update:value',
}

export const columns = [
  {
    id: 'deliveryService',
    label: translate('page.order-settings-number.deliveryService'),
    visible: true,
  },
  {
    id: 'platform',
    label: translate('page.order-settings-number.platform'),
    visible: true,
  },
  {
    id: 'locale',
    label: translate('page.order-settings-number.locale'),
    visible: true,
  },
  {
    id: 'type',
    label: translate('page.order-settings-number.type'),
    visible: true,
  },
  {
    id: 'method',
    label: translate('page.order-settings-number.method'),
    visible: true,
  },
];
