<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    :is-create-page="!isEdit"
    without-background
    @save="onSave"
    @cancel="onCancel"
  >
    <div :class="b('island')">
      <div :class="b('columns')">
        <div :class="b('column')">
          <formInput
            v-model:value="form.id"
            :label="$t('page.product-collections-item.id')"
            :placeholder="$t('page.product-collections-item.generated')"
            :tooltip-text="$t('page.product-collections-item.idTooltip')"
            disabled
            :class="b('item')"
          />

          <formTextarea
            v-model:value="form.name"
            :label="$t('page.product-collections-item.name')"
            :class="b('item')"
            :rules="rules.name"
            :error-message="errorMessages['name']"
            @blur="validationTouch('name')"
          />

          <formInput
            v-model:value="form.code"
            label="Код группы (en)"
            :class="b('item')"
            allow-only-code
            :rules="rules.code"
            :error-message="errorMessages['code']"
          />

          <formSelect
            v-model:value="form.locales"
            :label="$t('page.product-collections-item.locale')"
            :error-message="errorMessages['locales']"
            :class="b('item')"
            is-multiple
            :rules="rules.locales"
            :options="localeOptions"
            :is-loading="isLoadingLocale"
            @blur="validationTouch('locales')"
          />
        </div>
        <div :class="b('column')">
          <formSwitcher
            v-model:value="form.active"
            :label="$t('page.product-collections-item.activity')"
            :class="b('item')"
          />
        </div>
      </div>
    </div>

    <div :class="b('island')">
      <div :class="b('title')">
        {{ $t('page.product-collections-item.products') }}

        <uiTooltip
          :class="b('tooltip')"
          :text="$t('page.product-collections-item.productTooltip')"
          width=""
          max-width="320px"
        />
      </div>

      <addProductsForm
        v-model:values="form.productIds"
        :view="AddProductsFormViews.secondary"
        table-with-delete
        without-label
      />
    </div>
  </catalogTemplatePageItem>

  <cancelFormModal
    v-if="isCancelModalVisible"
    v-model:visible="isCancelModalVisible"
    :title="cancelFormModalText.title"
    :subtitle="cancelFormModalText.subtitle"
    @cancel="goBack"
    @continue="isCancelModalVisible = false"
  />
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { formInput } from '@/components/form/input';
import { formTextarea } from '@/components/form/textarea';
import { formSelect } from '@/components/form/select';
import { formSwitcher } from '@/components/form/switcher';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import api from '@/api';
import { useStatusToastStore } from '@/features/base/status-toast';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { composableParams } from '@/pages/content/model';
import { useLocaleOptions } from '@/composables/sync-data-options/useLocaleOptions';
import { addProductsForm } from '@/pages/shared/add-products-form';
import { AddProductsFormViews } from '@/pages/shared/add-products-form/model';
import { uiTooltip } from '@/components/ui/tooltip';
import { mapByKeys } from '@/helpers/object';

const { b } = useStyle('product-groups');

const toastStore = useStatusToastStore();
const { isLoadingLocale, fetchLocaleOptions, localeOptions } = useLocaleOptions();

const route = useRoute();
const router = useRouter();
const isCancelModalVisible = ref(false);

const form = ref({
  id: undefined,
  name: '',
  code: '',
  locales: [],
  productIds: [],
  active: true,
});

const isLoading = ref(false);

const rules = {
  locales: ['required'],
  name: ['required'],
  code: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const cancelFormModalText = computed(() => {
  let title = 'Отменить добавление новой группы товаров?';
  let subtitle = 'Вы уверены, что хотите выйти?';

  if (isEdited.value && isEdit.value) {
    title = 'Выйти без сохранения изменений?';
    subtitle = 'Все несохраненные изменения будут удалены. Вы уверены, что хотите выйти?';
  }

  return {
    title,
    subtitle,
  };
});

function onCancel() {
  setEditedData(form.value);

  if (isEdited.value) {
    isCancelModalVisible.value = true;
  } else {
    router.back();
  }
}

function goBack() {
  router.back();
}

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.product-collections-item.toastCreated');
  let errorToastText = translate('page.product-collections-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.product-collections-item.toastUpdated');
      errorToastText = translate('page.product-collections-item.toastErrorUpdated');

      await api.cms.productCollection.updateProductCollection(String(id), form.value);
    } else {
      await api.cms.productCollection.createProductCollection(form.value);
    }

    toastStore.addToast({ title: successToastText });

    goBack();
  } catch (error) {
    // eslint-disable-next-line
    console.error(error);

    toastStore.addToast({ title: errorToastText, isError: true });
  } finally {
    isLoading.value = false;
  }
}

onMounted(async () => {
  fetchLocaleOptions(composableParams);

  const { id } = route.params;

  if (id !== CREATE_MODE) {
    const { data } = await api.cms.productCollection.getProductCollectionById1(String(id));

    form.value = mapByKeys(form.value, data);
  }

  setEditedData(form.value);
});

</script>

<style scoped lang="scss">
.product-groups {
  &__island {
    padding: 20px 24px;
    background-color: color('white');
    border-radius: 12px;
    margin-bottom: 20px;
  }

  &__title {
    @include fontBold20;
    margin-bottom: 24px;
  }

  &__columns {
    display: grid;
    gap: 64px;
    grid-template-columns: 1fr 1fr;
  }

  &__item {
    margin-bottom: 24px;
  }
}
</style>
