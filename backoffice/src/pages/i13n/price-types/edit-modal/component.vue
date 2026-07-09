<template>
  <modalDialog
    max-width="640px"
    :title="item ? $t('page.i13n-priceTypes.editItem') : $t('page.i13n-priceTypes.newItem')"
    :loader-status="loaderStatus"
    v-model:visible="visibleDialog"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('form')">
      <formInput
        :label="$t('page.i13n-priceTypes.priceTypeCode')"
        :placeholder="$t('page.i13n-priceTypes.enterPriceTypeCode')"
        v-model:value="form.priceTypeId"
        :error-message="errorMessages['priceTypeId']"
        :rules="rules.priceTypeId"
        :disabled="Boolean(item)"
        @blur="validationTouch('priceTypeId')"
      />

      <formInput
        :label="$t('page.i13n-priceTypes.type')"
        :placeholder="$t('page.i13n-priceTypes.enterType')"
        v-model:value="form.type"
        :error-message="errorMessages['type']"
        :rules="rules.type"
        @blur="validationTouch('type')"
      />

      <formTextarea
        :label="$t('page.i13n-priceTypes.description')"
        :placeholder="$t('page.i13n-priceTypes.enterDescription')"
        v-model:value="form.description"
      />

      <formSelect
        :label="$t('page.i13n-priceTypes.locale')"
        :placeholder="$t('page.i13n-priceTypes.enterLocale')"
        v-model:value="form.locale"
        :options="localeOptions"
        :is-loading="isLoadingLocaleOptions"
        :error-message="errorMessages['locale']"
        :rules="rules.locale"
        @blur="validationTouch('locale')"
      />

      <formSwitcher
        :label="$t('page.i13n-priceTypes.baseType')"
        v-model:value="form.baseType"
      />

      <formSwitcher
        :label="$t('page.i13n-stores.activity')"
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
import { formInput } from '@/components/form/input';
import { initVuelidate } from '@/utils/validations';
import { formButton } from '@/components/form/button';
import { formSwitcher } from '@/components/form/switcher';
import { formTextarea } from '@/components/form/textarea';
import { FormButtonColors, FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';
import { BaseStoreDto, PriceTypeDto } from '@/api/generated/locale';
import api from '@/api';
import { clearObject } from '@/helpers/object.ts';
import { formSelect } from '@/components/form/select';
import {
  fetchLocales,
  isLoadingLocaleOptions,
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
  const initialData: PriceTypeDto = {
    priceTypeId: '',
    locale: '',
    baseType: true,
    description: '',
    type: '',
    activity: true,
  };

  return {
    ...initialData,
    ...pick(oldData, Object.keys(initialData)),
  };
};

const form = reactive(iniForm());

const rules = {
  priceTypeId: ['required'],
  locale: ['required'],
  type: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

watch(() => props.visible, (visible: boolean) => {
  visibleDialog.value = visible;
});

onMounted(() => {
  fetchLocales();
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
    const newData = clearObject<PriceTypeDto>(form);

    if (props.item) {
      const { data } = await api.locale.price.updatePriceType(newData.priceTypeId, newData);
      result = data;
    } else {
      const { data } = await api.locale.price.postPriceType(newData);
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
