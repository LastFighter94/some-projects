<template>
  <modalDialog
    max-width="640px"
    :title="item ? $t('page.i13n-locales.editItem') : $t('page.i13n-locales.newItem')"
    :loader-status="loaderStatus"
    v-model:visible="visibleDialog"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('form')">
      <formSelect
        :label="$t('page.i13n-locales.country')"
        :placeholder="$t('page.i13n-locales.selectCountry')"
        v-model:value="form.countryId"
        :options="countryOptions"
        :error-message="errorMessages['countryId']"
        :rules="rules.countryId"
        @blur="validationTouch('countryId')"
      />

      <formSelect
        :label="$t('page.i13n-locales.baseStore')"
        :placeholder="$t('page.i13n-locales.selectBaseStore')"
        v-model:value="form.baseStoreId"
        :options="baseStoreOptions"
        :error-message="errorMessages['baseStoreId']"
        :rules="rules.baseStoreId"
        @blur="validationTouch('baseStoreId')"
      />

      <formSelect
        :label="$t('page.i13n-locales.region')"
        v-model:value="form.regionsIds"
        is-multiple
        :is-loading="isLoadingRegionOptions"
        :options="regionOptions"
      />

      <formSwitcher
        :label="$t('page.i13n-locales.activity')"
        v-model:value="form.activity"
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
import { formSwitcher } from '@/components/form/switcher';
import { initVuelidate } from '@/utils/validations';
import { formButton } from '@/components/form/button';
import { FormButtonColors, FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';
import { LocaleDto, LocaleResponseDto } from '@/api/generated/locale';
import api from '@/api';
import { formSelect } from '@/components/form/select';
import { clearObject } from '@/helpers/object.ts';
import {
  baseStoreOptions,
  countryOptions,
  fetchBaseStories,
  fetchCountries, fetchRegions, isLoadingRegionOptions, regionOptions,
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
    type: Object as PropType<LocaleResponseDto | null>,
    default: () => null,
  },
});

const { b } = useStyle('i13n-edit-modal');

const visibleDialog = ref(props.visible);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);

const iniForm = () => {
  const oldData = props.item || {};
  const initialData = {
    baseStoreId: '',
    countryId: '',
    activity: true,
    regionsIds: [],
  };

  return {
    ...initialData,
    ...pick(oldData, Object.keys(initialData)),
  };
};

const form = reactive(iniForm());

const rules = {
  baseStoreId: ['required'],
  countryId: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

watch(() => props.visible, (visible: boolean) => {
  visibleDialog.value = visible;
});

onMounted(() => {
  fetchCountries();
  fetchBaseStories();
  fetchRegions();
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
    const newData: LocaleDto = clearObject({
      ...form,
    });

    if (props.item) {
      const { data } = await api.locale.locale.updateLocale(props.item.locale as string, newData);
      result = data;
    } else {
      const { data } = await api.locale.locale.postLocale(newData);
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

  &__row-block {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-column-gap: 24px;
  }
}
</style>
