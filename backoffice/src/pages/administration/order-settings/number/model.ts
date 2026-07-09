import { NumberSettingsDtoMethodEnum, NumberSettingsDtoTypeEnum } from '@/api/generated/oms';

export interface Form {
    name: string,
    method: NumberSettingsDtoMethodEnum,
    type: NumberSettingsDtoTypeEnum,
    prefix: string,
    orderNumberWithinMultiCart: false,
    mask: string,
    locale: {
      countryId: string,
      baseStoreId: string,
    },
}
