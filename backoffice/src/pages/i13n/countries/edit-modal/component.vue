<template>
  <modalDialog
    max-width="640px"
    :title="item ? $t('page.i13n-countries.editItem') : $t('page.i13n-countries.newItem')"
    :loader-status="loaderStatus"
    v-model:visible="visibleDialog"
    @update:visible="emitVisibleDialog"
  >
    <div :class="b('form')">
      <formInput
        :label="$t('page.i13n-countries.country')"
        :placeholder="$t('page.i13n-countries.enterCountryName')"
        v-model:value="form.name"
        :error-message="errorMessages['name']"
        :rules="rules.name"
        @blur="validationTouch('name')"
      />

      <formInput
        :label="$t('page.i13n-countries.countryCode')"
        :placeholder="$t('page.i13n-countries.enterCountryCode')"
        v-model:value="form.countryId"
        :error-message="errorMessages['countryId']"
        :rules="rules.countryId"
        :disabled="Boolean(item)"
        @blur="validationTouch('countryId')"
      />

      <formSwitcher
        :label="$t('page.i13n-basestores.activity')"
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
          can-click-on-disabled
          :gaps="FormButtonGaps.medium"
          @click="saveItem"
        >
          {{ $t('modal.confirm.save') }}
        </formButton>
      </div>
    </template>
  </modalDialog>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import { reactive, ref, watch } from 'vue';
import pick from 'lodash/pick';
import { modalDialog } from '@/components/modal/dialog';
import { EditModalEvents } from '@/pages/i13n/countries/edit-modal/model.ts';
import { useStyle } from '@/utils/style.ts';
import { BlockLoaderStatuses } from '@/components/blocks/loader/model.ts';
import { formInput } from '@/components/form/input';
import { formSwitcher } from '@/components/form/switcher';
import { initVuelidate } from '@/utils/validations';
import { formButton } from '@/components/form/button';
import { FormButtonColors, FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';
import type { CountryDto } from '@/api/generated/locale';
import api from '@/api';
import { clearObject } from '@/helpers/object.ts';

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
    type: Object as PropType<CountryDto | null>,
    default: () => null,
  },
});

const { b } = useStyle('i13n-edit-modal');

const visibleDialog = ref(props.visible);
const loaderStatus = ref<BlockLoaderStatuses>(BlockLoaderStatuses.default);

const iniForm = () => {
  const oldData = props.item || {};
  const initialData = {
    name: '',
    countryId: '',
    activity: true,
  };

  return {
    ...initialData,
    ...pick(oldData, Object.keys(initialData)),
  };
};

const form = reactive(iniForm());

const rules = {
  name: ['required'],
  countryId: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

watch(() => props.visible, (visible: boolean) => {
  visibleDialog.value = visible;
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

    if (props.item) {
      const { data } = await api.locale.countries.updateCountry(form.countryId, clearObject(form));
      result = data;
    } else {
      const { data } = await api.locale.countries.postCountry(clearObject(form));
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
