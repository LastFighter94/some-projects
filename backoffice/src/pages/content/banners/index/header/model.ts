import { LocaleDto } from '@/api/generated/locale';
import { translate } from '@/utils/i18n';

export enum HeaderEvents {
  updateValue = 'update:value',
  add = 'add',
  delete = 'delete',
}

export interface Filter {
  search: undefined | string;
  filters: {
    slot: undefined | string;
    activeFrom: undefined | string;
    activeTo: undefined | string;
    sortIndex: undefined | number;
    isActive: undefined | boolean;
    locales: undefined | LocaleDto[];
  }
}

export const columns = [
  {
    id: 'slots',
    label: translate('page.banners.slots'),
    visible: true,
  },
  {
    id: 'locale',
    label: translate('page.banners.locale'),
    visible: true,
  },
  {
    id: 'activity',
    label: translate('page.banners.activity'),
    visible: true,
  },
  {
    id: 'sortIndex',
    label: translate('page.banners.sortIndex'),
    visible: true,
  },
  {
    id: 'activityDate',
    label: translate('page.banners.activityDate'),
    visible: true,
  },
];
