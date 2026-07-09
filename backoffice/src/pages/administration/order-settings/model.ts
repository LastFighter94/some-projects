import { LocaleDto } from '@/api/generated/locale';
import { DictionaryParams } from '@/components/form/select/model';
import { NumberSettingsDtoMethodEnum, NumberSettingsDtoTypeEnum, NumberSettingsRequestDeliveryServiceEnum, NumberSettingsRequestPlatformEnum } from '@/api/generated/oms';
import { translate } from '@/utils/i18n.ts';

export const composableParams:DictionaryParams = {
  keyValue: (item) => {
    return `${(item as LocaleDto).baseStoreId.toLowerCase()} - ${(item as LocaleDto).countryId.toLowerCase()}`;
  },
};

export const platformOptions = {
  [NumberSettingsRequestPlatformEnum.Android]: {
    label: translate('page.order-settings-number.android'),
    value: NumberSettingsRequestPlatformEnum.Android,
  },
  [NumberSettingsRequestPlatformEnum.Ios]: {
    label: translate('page.order-settings-number.ios'),
    value: NumberSettingsRequestPlatformEnum.Ios,
  },
  [NumberSettingsRequestPlatformEnum.Web]: {
    label: translate('page.order-settings-number.web'),
    value: NumberSettingsRequestPlatformEnum.Web,
  },
};

export const deliveryServiceOptions = {
  [NumberSettingsRequestDeliveryServiceEnum.Yandex]: {
    label: translate('page.order-settings-number.yandex'),
    value: NumberSettingsRequestDeliveryServiceEnum.Yandex,
  },
  [NumberSettingsRequestDeliveryServiceEnum.Dostavista]: {
    label: translate('page.order-settings-number.dostavista'),
    value: NumberSettingsRequestDeliveryServiceEnum.Dostavista,
  },
};

export const methodOptions = {
  [NumberSettingsDtoMethodEnum.Delivery]: {
    label: translate('page.order-settings-number.delivery'),
    value: NumberSettingsDtoMethodEnum.Delivery,
  },
  [NumberSettingsDtoMethodEnum.Pickup]: {
    label: translate('page.order-settings-number.selfPickup'),
    value: NumberSettingsDtoMethodEnum.Pickup,
  },
};

export const typeOptions = {
  [NumberSettingsDtoTypeEnum.Booking]: {
    label: translate('page.order-settings-number.booking'),
    value: NumberSettingsDtoTypeEnum.Booking,
  },
  [NumberSettingsDtoTypeEnum.ShipFromStore]: {
    label: translate('page.order-settings-number.shipFromStore'),
    value: NumberSettingsDtoTypeEnum.ShipFromStore,
  },
  [NumberSettingsDtoTypeEnum.ShipToStore]: {
    label: translate('page.order-settings-number.shipToStore'),
    value: NumberSettingsDtoTypeEnum.ShipToStore,
  },
};
