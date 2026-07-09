<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    :name="isEdit ? form.value : ''"
    :is-create-page="!isEdit"
    @save="saveClicked"
    @cancel="cancelClicked"
  >
    <formInput
      v-model:value="form.id"
      :class="b('input')"
      disabled
      placeholder=""
      tooltip-text="1"
      :label="$t('page.catalog-units-measurement-add.id')"
      :error-message="errorMessages['id']"
      @blur="validationTouch('id')"
    />

    <formInput
      v-model:value="form.value"
      :class="b('input')"
      tooltip-text="1"
      :label="$t('page.catalog-units-measurement-add.text')"
      :placeholder="$t('page.catalog-units-measurement-add.textPlaceholder')"
      :error-message="errorMessages['value']"
      :rules="rules['value']"
      @blur="validationTouch('value')"
    />

    <formInput
      v-model:value="form.url"
      :class="b('input')"
      tooltip-text="1"
      :label="$t('page.catalog-units-measurement-add.url')"
      :placeholder="$t('page.catalog-units-measurement-add.textPlaceholder')"
      :rules="rules['url']"
      :error-message="errorMessages['url']"
      @blur="validationTouch('url'); stopTransliterate()"
    />

    <formInput
      v-model:value="form.code"
      :class="b('input')"
      tooltip-text="1"
      :label="$t('page.catalog-units-measurement-add.code')"
      :placeholder="$t('page.catalog-units-measurement-add.textPlaceholder')"
      :rules="rules['code']"
      :error-message="errorMessages['code']"
      @blur="validationTouch('code'); stopTransliterate()"
    />
  </catalogTemplatePageItem>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import pick from 'lodash/pick';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { formInput } from '@/components/form/input';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import { useTransliterate } from '@/composables/use-transliterate';
import api from '@/api';
import { useStatusToastStore } from '@/features/base/status-toast';
import { NsiValueDto } from '@/api/generated/locale';

const { b } = useStyle('units-measurement');

const route = useRoute();
const router = useRouter();
const toastStore = useStatusToastStore();

const initForm = (data: Partial<NsiValueDto> = {}) => {
  const initialData = {
    id: '',
    value: '',
    code: '',
    url: '',
  };

  return {
    ...initialData,
    ...pick(data, Object.keys(initialData)),
  };
};

const form = reactive(initForm());

const rules = {
  url: ['required', 'urlPath'],
  code: ['required'],
  value: ['required'],
};

const isLoading = ref(false);

const { stopTransliterate } = useTransliterate(form, 'value', ['code', 'url']);

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

onMounted(async () => {
  if (!isEdit.value) {
    return;
  }

  try {
    isLoading.value = true;
    const { id } = route.params;
    const { data } = await api.locale.unitMeasure.getById(Number(id));
    stopTransliterate();
    Object.assign(form, initForm(data));
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoading.value = false;
  }
});

async function saveClicked() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.catalog-units-measurement-add.toastCreated');
  let errorToastText = translate('page.catalog-units-measurement-add.toastErrorCreated');

  try {
    isLoading.value = true;

    if (isEdit.value) {
      const { id } = route.params;
      successToastText = translate('page.catalog-units-measurement-add.toastUpdated');
      errorToastText = translate('page.catalog-units-measurement-add.toastErrorUpdated');

      await api.locale.unitMeasure.update(Number(id), form);
    } else {
      await api.locale.unitMeasure.create(form);
    }

    router.back();

    toastStore.addToast({ title: successToastText });
  } catch (e) {
    // eslint-disable-next-line
    console.error(e);

    toastStore.addToast({ title: errorToastText, isError: true });
  } finally {
    isLoading.value = false;
  }
}

function cancelClicked() {
  router.back();
}
</script>

<style scoped lang="scss">
.units-measurement {
  &__input {
    margin-bottom: 24px;
    max-width: 640px;
  }
}
</style>
