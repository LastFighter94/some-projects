import { LocaleDto } from '@/api/generated/locale';
import { DictionaryParams } from '@/components/form/select/model';

export const composableParams:DictionaryParams = {
  keyValue: (item) => {
    return {
      baseStoreId: (item as LocaleDto).baseStoreId.toLowerCase(),
      countryId: (item as LocaleDto).countryId.toLowerCase(),
    };
  },
};
