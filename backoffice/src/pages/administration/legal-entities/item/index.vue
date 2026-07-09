<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    :is-create-page="!isEdit"
    @save="onSave"
    @cancel="cancelClicked"
  >
    <div :class="b('columns')">
      <div :class="b('column')">
        <formSelect
          v-model:value="form.locale"
          :class="b('input')"
          :async-options-composable="useLocaleOptions"
          :label="$t('page.legal-entites-item.locale')"
        />

        <formInput
          v-model:value="form.name"
          :class="b('input')"
          :label="$t('page.legal-entites-item.name')"
          :placeholder="$t('page.legal-entites-item.enterName')"
          :rules="rules.name"
          :error-message="errorMessages['name']"
          @blur="validationTouch('name')"
        />

        <formInput
          v-model:value="form.inn"
          :label="$t('page.legal-entites-item.inn')"
          :placeholder="$t('page.legal-entites-item.enterInn')"
          :class="b('input')"
          :rules="rules.inn"
          :error-message="errorMessages['inn']"
          @blur="validationTouch('inn')"
        />

        <formInput
          v-model:value="form.kpp"
          :label="$t('page.legal-entites-item.kpp')"
          :placeholder="$t('page.legal-entites-item.enterInn')"
          :class="b('input')"
        />

        <formInput
          v-model:value="form.bic"
          :label="$t('page.legal-entites-item.bik')"
          :placeholder="$t('page.legal-entites-item.enterNineSymb')"
          :class="b('input')"
        />

        <addProductsForm
          v-model:values="form.storesIds"
        />
      </div>
      <div :class="b('column')">
        <formInput
          v-model:value="form.ogrn"
          :label="$t('page.legal-entites-item.ogrn')"
          :placeholder="$t('page.legal-entites-item.enterOgrn')"
          :class="b('input')"
        />

        <div :class="b('row-block-two')">
          <formInput
            v-model:value="form.zip"
            :label="$t('page.legal-entites-item.zip')"
            :placeholder="$t('page.legal-entites-item.enterZip')"
            :class="b('input')"
          />

          <formInput
            v-model:value="form.city"
            :label="$t('page.legal-entites-item.city')"
            :placeholder="$t('page.legal-entites-item.enterCity')"
            :class="b('input')"
          />
        </div>

        <formInput
          v-model:value="form.street"
          :label="$t('page.legal-entites-item.address')"
          :placeholder="$t('page.legal-entites-item.enterName')"
          :class="b('input')"
        />

        <div :class="b('row-block-three')">
          <formInput
            v-model:value="form.number"
            :label="$t('page.legal-entites-item.home')"
            :placeholder="$t('page.legal-entites-item.enterNumber')"
            :class="b('input')"
          />

          <formInput
            v-model:value="form.corp"
            :label="$t('page.legal-entites-item.corp')"
            :placeholder="$t('page.legal-entites-item.enterNumber')"
            :class="b('input')"
          />

          <formInput
            v-model:value="form.office"
            :label="$t('page.legal-entites-item.office')"
            :placeholder="$t('page.legal-entites-item.enterNumber')"
            :class="b('input')"
          />
        </div>
      </div>
    </div>
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import api from '@/api';
import { LegalEntityDto } from '@/api/generated/locale';
import { useStatusToastStore } from '@/features/base/status-toast';
import { addProductsForm } from '@/pages/administration/shared/add-stores-form';
import { id as makeId } from '@/helpers/index.ts';
import { useLocaleOptions } from '@/composables/async-data-options/useLocaleOptions';

const { b } = useStyle('legal-entites');

const toastStore = useStatusToastStore();

const route = useRoute();
const router = useRouter();

interface Form {
  name: string,
  legalEntityId: string,
  inn: null | string,
  kpp: null | number,
  bic: null | number,
  city: string,
  street: string,
  corp: string,
  office: string,
  locale: string,
  zip: null | number,
  ogrn: null | number,
  number: null | number,
  storesIds: Array<string>,
}

const form = ref<Form>({
  legalEntityId: '',
  name: '',
  inn: null,
  kpp: null,
  bic: null,
  city: '',
  street: '',
  corp: '',
  office: '',
  locale: '',
  zip: null,
  ogrn: null,
  number: null,
  storesIds: [],
});

const isLoading = ref(false);

const rules = {
  inn: ['required'],
  name: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

function cancelClicked() {
  router.back();
}

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.legal-entites-item.toastCreated');
  let errorToastText = translate('page.legal-entites-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    const data: LegalEntityDto = {
      inn: form.value.inn as unknown as string,
      legalEntityId: String(form.value.legalEntityId),
      locale: form.value.locale,
      name: form.value.name,
      city: form.value.city,
      street: form.value.street,
      corp: form.value.corp,
      office: form.value.office,
      kpp: form.value.kpp as number,
      bic: form.value.bic as number,
      zip: form.value.zip as number,
      ogrn: form.value.ogrn as number,
      number: form.value.number as number,
      storesIds: form.value.storesIds,
    };

    if (id !== CREATE_MODE) {
      successToastText = translate('page.legal-entites-item.toastUpdated');
      errorToastText = translate('page.legal-entites-item.toastErrorUpdated');

      await api.locale.legalEntites.updateLegalEntity(String(id), data);
    } else {
      await api.locale.legalEntites.postLegalEntity(data);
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

  if (id !== CREATE_MODE) {
    const { data } = await api.locale.legalEntites.getLegalEntityById(String(id));

    // @ts-ignore
    form.value = {
      bic: data.bic as number,
      city: data.city as string,
      corp: data.corp as string,
      inn: data.inn as string,
      kpp: data.kpp as number,
      locale: data.locale as string,
      name: data.name as string,
      number: data.number as number,
      office: data.office as string,
      ogrn: data.ogrn as number,
      storesIds: data.storesIds as string[],
      street: data.street as string,
      zip: data.zip as number,
    };
  } else {
    form.value.legalEntityId = makeId();
  }
});

</script>

<style scoped lang="scss">
.legal-entites {
  &__columns {
    display: grid;
    gap: 64px;
    grid-template-columns: 1fr 1fr;
  }

  &__input {
    margin-bottom: 24px;
  }

  &__row-block-two {
    display: grid;
    gap: 24px;
    grid-template-columns: 200px 1fr;
  }

  &__row-block-three {
    display: grid;
    gap: 24px;
    grid-template-columns: 1fr 1fr 1fr;
    margin-bottom: 24px;
  }
}
</style>
