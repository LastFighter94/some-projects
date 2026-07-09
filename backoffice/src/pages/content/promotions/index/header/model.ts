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
    activeFrom: undefined | string;
    activeTo: undefined | string;
    showOnMainPage: undefined | number;
    isActive: undefined | boolean;
    locales: undefined | LocaleDto[];
  }
}

export const columns = [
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
    id: 'showOnMainPage',
    label: translate('page.banners.showOnMainPage'),
    visible: true,
  },
  {
    id: 'activityDate',
    label: translate('page.banners.activityDate'),
    visible: true,
  },
];
