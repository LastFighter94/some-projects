<template>
  <modalDialog
    max-width="640px"
    :title="item ? $t('page.i13n-localization.editItem') : $t('page.i13n-localization.newItem')"
    :loader-status="loaderStatus"
    v-model:visible="visibleDialog"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('form')">
      <formSelect
        :label="$t('page.i13n-localization.language')"
        :placeholder="$t('page.i13n-localization.selectLanguage')"
        v-model:value="form.languageId"
        :options="languageOptions"
        :disabled="Boolean(item)"
        :is-loading="isLoadingLanguageOptions"
        :error-message="errorMessages['languageId']"
        :rules="rules.languageId"
        @blur="validationTouch('languageId')"
      />

      <formSelect
        :label="$t('page.i13n-localization.locale')"
        :placeholder="$t('page.i13n-localization.enterLocale')"
        v-model:value="form.locale"
        :options="localeOptions"
        :disabled="Boolean(item)"
        :is-loading="isLoadingLocaleOptions"
        :error-message="errorMessages['locale']"
        :rules="rules.locale"
        @blur="validationTouch('locale')"
      />

      <formInput
        :label="$t('page.i13n-localization.tokenKey')"
        :placeholder="$t('page.i13n-localization.enterTokenKey')"
        v-model:value="form.tokenKey"
        :error-message="errorMessages['tokenKey']"
        :disabled="Boolean(item)"
        :rules="rules.tokenKey"
        @blur="validationTouch('tokenKey')"
      />

      <formInput
        :label="$t('page.i13n-localization.value')"
        :placeholder="$t('page.i13n-localization.enterValue')"
        v-model:value="form.value"
        :error-message="errorMessages['value']"
        :rules="rules.value"
        @blur="validationTouch('value')"
      />

      <formTextarea
        :label="$t('page.i13n-localization.description')"
        :placeholder="$t('page.i13n-localization.enterDescription')"
        v-model:value="form.description"
      />
    </div>
    <template #footer>
      <div :class="b('footer')">
        <formButton
          :view="FormButtonViews.tertiary"
          :color="FormButtonColors.black"
          :gaps="FormButtonGaps.medium"
          @click="visibleDialog = false"
        >
          {{ $t('modal.confirm.cancel') }}
        </formButton>
        <formButton
          :disabled="!isValidForm"
          :gaps="FormButtonGaps.medium"
          can-click-on-disabled
          @click="saveItem"
        >
          {{ $t('modal.confirm.save') }}
        </formButton>
      </div>
    </template>
  </modalDialog>
</template>

<script setup lang="ts">
import { onMounted, PropType, reactive, ref, watch } from 'vue';
import pick from 'lodash/pick';
import { modalDialog } from '@/components/modal/dialog';
import { EditModalEvents } from '@/pages/i13n/countries/edit-modal/model.ts';
import { useStyle } from '@/utils/style.ts';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { formInput } from '@/components/form/input';
import { initVuelidate } from '@/utils/validations';
import { formButton } from '@/components/form/button';
import { formTextarea } from '@/components/form/textarea';
import { FormButtonColors, FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';
import { BaseStoreDto, LocalizationDto } from '@/api/generated/locale';
import api from '@/api';
import { clearObject } from '@/helpers/object.ts';
import { formSelect } from '@/components/form/select';
import {
  fetchLanguages,
  fetchLocales, isLoadingLanguageOptions,
  isLoadingLocaleOptions, languageOptions,
  localeOptions,
} from '@/pages/i13n/shared/select-options-value';

const emit = defineEmits(Object.values(EditModalEvents));

const props = defineProps({
  /**
   * v-model:visible
   */
  visible: {
    type: Boolean,
    default: false,
  },
  item: {
    type: Object as PropType<BaseStoreDto | null>,
    default: () => null,
  },
});

const { b } = useStyle('i13n-edit-modal');

const visibleDialog = ref(props.visible);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);

const iniForm = () => {
  const oldData = props.item || {};
  const initialData: LocalizationDto = {
    languageId: '',
    locale: '',
    tokenKey: '',
    value: '',
    description: '',
  };

  return {
    ...initialData,
    ...pick(oldData, Object.keys(initialData)),
  };
};

const form = reactive(iniForm());

const rules = {
  locale: ['required'],
  languageId: ['required'],
  tokenKey: ['required'],
  value: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

watch(() => props.visible, (visible: boolean) => {
  visibleDialog.value = visible;
});

onMounted(() => {
  fetchLocales();
  fetchLanguages();
});

function emitVisibleDialog(value: boolean) {
  emit(EditModalEvents.updateVisible, value);
}

async function saveItem() {
  if (!isValidForm.value) {
    touchForm();
    return;
  }

  loaderStatus.value = BlockLoaderStatuses.loading;

  try {
    let result = {};
    const newData = clearObject<LocalizationDto>(form);

    if (props.item) {
      const { data } = await api.locale.localization.updateLocalization(newData);
      result = data;
    } else {
      const { data } = await api.locale.localization.postLocalization(newData);
      result = data;
    }

    loaderStatus.value = BlockLoaderStatuses.success;
    emit(EditModalEvents.saved, {
      ...props.item,
      ...result,
    });
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);
    loaderStatus.value = BlockLoaderStatuses.default;
  }
}
</script>

<style scoped lang="scss">
.i13n-edit-modal {
  display: block;

  &__footer {
    display: flex;
    justify-content: flex-end;
    grid-column-gap: 16px;
  }

  &__form {
    display: flex;
    flex-direction: column;
    grid-row-gap: 24px;
  }
}
</style>
