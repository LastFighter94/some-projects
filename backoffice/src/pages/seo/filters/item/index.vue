<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    :is-create-page="!isEdit"
    @save="onSave"
    @cancel="cancelClicked"
  >
    <formInput
      v-model:value="form.id"
      :class="b('input')"
      tooltip-text="1"
      :label="$t('page.seo-filter-form.id')"
      disabled
    />

    <formSelect
      v-model:value="form.attributeId"
      :class="b('input')"
      :label="$t('page.seo-filter-form.attributeId')"
      :is-loading="isLoadingAttribute"
      :options="filteredAttributeOptions"
      :rules="rules.value"
      :error-message="errorMessages['attributeId']"
      @blur="validationTouch('attributeId')"
      @select="onUpdateAttribute"
    />

    <formSelect
      v-model:value="form.value"
      :class="b('input')"
      :label="$t('page.seo-filter-form.value')"
      :rules="rules.value"
      :disabled="!form.attributeId"
      :is-loading="isLoadingAttributeDictionary"
      :options="selectOptions"
      :error-message="errorMessages['value']"
      @blur="validationTouch('value')"
      @update:value="onUpdateValue"
    />

    <formInput
      v-model:value="form.seoFacet"
      :class="b('input')"
      :label="$t('page.seo-filter-form.seoFacet')"
      :rules="rules.value"
      :disabled="!form.value"
      :error-message="errorMessages['seoFaces']"
      @blur="validationTouch('seoFaces')"
    />
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { useStyle } from '@/utils/style.ts';
import api from '@/api';
import { useStatusToastStore } from '@/features/base/status-toast';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { FormSelectOption } from '@/components/form/select/model';
import { useAttributeOptions } from '@/composables/sync-data-options/useAttributeOptions';
import { useAttributeDictionaryOptions } from '@/composables/sync-data-options/useAttibuteDictionary';
import { BaseAttributeDtoTypeEnum, BaseAttributeDto } from '@/api/generated/product';
import { initVuelidate } from '@/utils/validations';
import { transliterate } from '@/helpers';

const { b } = useStyle('seo-filters');

const toastStore = useStatusToastStore();

const route = useRoute();
const router = useRouter();

const { attributeOptions, fetchAttributeOptions, isLoadingAttribute } = useAttributeOptions();
const { attributeDictionaryOptions, fetchAttributeDictionaryOptions, isLoadingAttributeDictionary } = useAttributeDictionaryOptions({
  valueKeys: ['id', 'countryId', 'cityId', 'regionId', 'languageId', 'code', 'baseStoreId', 'countryId', 'storeId', 'nsiId'],
});

const filteredAttributeOptions = computed(() => {
  return attributeOptions.value.filter((item) => {
    return [BaseAttributeDtoTypeEnum.Boolean, BaseAttributeDtoTypeEnum.Dictionary].includes(item.data?.type);
  });
});

const form = ref({
  id: '',
  attributeId: '',
  value: '',
  seoFacet: '',
});

const currentAttribute = ref<BaseAttributeDto | null>(null);

const rules = {
  attributeId: ['required'],
  value: ['required'],
  seoFacet: ['required'],
};

const booleanOptions = [
  { label: 'Да', value: true },
  { label: 'Нет', value: false },
];

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isLoading = ref(false);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const selectOptions = computed(() => {
  return currentAttribute.value?.type === 'BOOLEAN' ? booleanOptions : attributeDictionaryOptions.value;
});

function cancelClicked() {
  router.back();
}

function onUpdateAttribute(payload: FormSelectOption) {
  attributeDictionaryOptions.value = [];
  currentAttribute.value = payload.data as BaseAttributeDto;

  if (currentAttribute.value.type === 'DICTIONARY') {
    // @ts-ignore
    fetchAttributeDictionaryOptions(currentAttribute.value.dictionaryName);
  }

  form.value.seoFacet = '';
  form.value.value = '';
}

function onUpdateValue() {
  const firstWord = currentAttribute.value?.name;
  let secondWord = '';

  if (currentAttribute.value?.type === 'DICTIONARY' && form.value.value) {
    const option = selectOptions.value.find((item) => item.value === form.value.value);

    if (option && option.label) {
      secondWord = `-${option.label}`;
    }
  }

  if (!form.value.seoFacet) {
    form.value.seoFacet = transliterate(firstWord + secondWord).toLowerCase();
  }
}

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.filters-item.toastCreated');
  let errorToastText = translate('page.filters-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    const data = {
      attributeId: form.value.attributeId,
      value: form.value.value,
      seoFacet: form.value.seoFacet,
    };

    if (id !== CREATE_MODE) {
      successToastText = translate('page.filters-item.toastUpdated');
      errorToastText = translate('page.filters-item.toastErrorUpdated');

      await api.product.seoFacet.update4(id as string, data);
    } else {
      await api.product.seoFacet.create4(data);
    }

    toastStore.addToast({ title: successToastText });

    cancelClicked();
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);

    toastStore.addToast({ title: errorToastText, isError: true });
  } finally {
    isLoading.value = false;
  }
}

onMounted(async () => {
  const { id } = route.params;

  fetchAttributeOptions();

  if (id !== CREATE_MODE) {
    try {
      isLoading.value = true;

      const { data } = await api.product.seoFacet.findById3(id as string);

      // @ts-ignore
      fetchAttributeDictionaryOptions(data.attribute?.dictionaryName);

      form.value = {
        id: data.id,
        attributeId: data.attribute?.id ?? '',
        value: (data.value?.nsiId ? String(data.value?.nsiId) : ''),
        seoFacet: data.seoFacet ?? '',
      };
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log(error);
    } finally {
      isLoading.value = false;
    }
  }
});

</script>

<style scoped lang="scss">
.seo-filters {
  &__input {
    margin-bottom: 24px;
    max-width: 640px;
  }

  &__row-block {
    max-width: 640px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-column-gap: 8px;
    margin-bottom: 24px;
  }
}
</style>
