<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-create-page="!isEdit"
    :is-loading="isLoading"
    without-background
    @save="onSave"
    @cancel="onCancel"
  >
    <div :class="b('island')">
      <div :class="b('columns')">
        <div :class="b('column')">
          <formInput
            v-model:value="form.id"
            :label="$t('page.placement-tabs-item.id')"
            :placeholder="$t('page.placement-tabs-item.generated')"
            disabled
            :class="b('item')"
          />

          <formTextarea
            v-model:value="form.title"
            :label="$t('page.placement-tabs-item.header')"
            :class="b('item')"
            :rules="rules.title"
            :error-message="errorMessages['title']"
            @blur="validationTouch('title')"
          />

          <formSelect
            v-model:value="form.locales"
            :label="$t('page.placement-tabs-item.locale')"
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
            :label="$t('page.placement-tabs-item.activity')"
            :class="b('item')"
          />

          <formInput
            v-model:value="form.sortIndex"
            :label="$t('page.placement-tabs-item.index')"
            :class="b('item')"
            mask="sortIndex"
          />
        </div>
      </div>
    </div>

    <div :class="b('island')">
      <div :class="b('title')">{{ $t('page.placement-tabs-item.products') }}</div>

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
import { mapByKeys } from '@/helpers/object';

const { b } = useStyle('placement-tabs-item');

const toastStore = useStatusToastStore();
const { isLoadingLocale, fetchLocaleOptions, localeOptions } = useLocaleOptions();

const route = useRoute();
const router = useRouter();
const isCancelModalVisible = ref(false);

const form = ref({
  id: undefined,
  title: '',
  sortIndex: 1,
  locales: [],
  productIds: [],
  active: true,
});

const isLoading = ref(false);

const rules = {
  locales: ['required'],
  title: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const cancelFormModalText = computed(() => {
  let title = 'Отменить добавление рекламного размещения?';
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

  let successToastText = translate('page.placement-tabs-item.toastCreated');
  let errorToastText = translate('page.placement-tabs-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.placement-tabs-item.toastUpdated');
      errorToastText = translate('page.placement-tabs-item.toastErrorUpdated');

      await api.cms.placementTabs.updatePlacementTab(String(id), form.value);
    } else {
      await api.cms.placementTabs.createPlacementTab(form.value);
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
    const { data } = await api.cms.placementTabs.getPlacementTabById(String(id));

    form.value = mapByKeys(form.value, data);
  }

  setEditedData(form.value);
});

</script>

<style scoped lang="scss">
.placement-tabs-item {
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
