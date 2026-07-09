<template>
  <catalogTemplatePageItem
    :breadcrumbs="breadcrumbs"
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    :is-create-page="!isEdit"
    @save="onSave"
    @cancel="cancelClicked"
  >
    <div :class="b('columns')">
      <div :class="b('column')">
        <formInput
          v-model:value="form.id"
          :class="b('input')"
          tooltip-text="1"
          :placeholder="$t('page.search-hint-item.generated')"
          :label="$t('page.search-hint-item.id')"
          disabled
        />

        <formInput
          v-model:value="form.hint"
          :class="b('input')"
          :label="$t('page.search-hint-item.hint')"
          :rules="rules.hint"
          :error-message="errorMessages['hint']"
          @blur="validationTouch('hint')"
        />

        <formInput
          v-model:value="form.url"
          :class="b('input')"
          :label="$t('page.search-hint-item.url')"
          :rules="rules.url"
          :error-message="errorMessages['url']"
          @blur="validationTouch('url')"
        />

        <formSelect
          v-model:value="form.locales"
          :label="$t('page.search-hint-item.locale')"
          :error-message="errorMessages['locales']"
          :class="b('input')"
          is-multiple
          :rules="rules.locales"
          :options="localeOptions"
          :is-loading="isLoadingLocale"
          @blur="validationTouch('locales')"
        />

        <div :class="b('row-block')">
          <formDatepicker
            v-model:value="form.startDate"
            :label="$t('page.search-hint-item.period')"
            :placeholder="$t('page.search-hint-item.from')"
          />

          <formDatepicker
            v-model:value="form.endDate"
            :placeholder="$t('page.search-hint-item.to')"
          />
        </div>

        <formInput
          v-model:value="form.sortIndex"
          :class="b('input')"
          mask="sortIndex"
          :label="$t('page.search-hint-item.sortIndex')"
        />
      </div>
      <div :class="b('column')">
        <formSwitcher
          :label="$t('page.search-hint-item.activity')"
          v-model:value="form.isActive"
        />
      </div>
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
import { BreadcrumbItem } from '@/components/ui/breadcrumbs/model.ts';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE, RouterNames } from '@/router/model.ts';
import { useStyle } from '@/utils/style.ts';
import api from '@/api';
import { useStatusToastStore } from '@/features/base/status-toast';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { initVuelidate } from '@/utils/validations';
import { formSwitcher } from '@/components/form/switcher';
import { useLocaleOptions } from '@/composables/sync-data-options/useLocaleOptions';
import { composableParams } from '@/pages/content/model';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { formDatepicker } from '@/components/form/datepicker';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';

const { b } = useStyle('search-hint-item');

const toastStore = useStatusToastStore();

const route = useRoute();
const router = useRouter();
const isCancelModalVisible = ref(false);

const form = ref({
  id: undefined,
  hint: '',
  url: '',
  startDate: '',
  endDate: '',
  isActive: true,
  sortIndex: 1,
  locales: [],
});

const rules = {
  hint: ['required'],
  locales: ['required', 'requiredArray'],
  url: ['required'],
};

const { isLoadingLocale, fetchLocaleOptions, localeOptions } = useLocaleOptions();
const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();

const isLoading = ref(false);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const breadcrumbs: Array<BreadcrumbItem> = [
  { label: translate('page.search-hint-item.mainBreadcrumbs'), linkName: RouterNames.monetization },
  { label: translate('page.search-hint-item.middleBreadcrumbs'), linkName: RouterNames.monetizationSearchHint },
  { label: isEdit.value ? translate('page.search-hint-item.editBreadcrumbs') : translate('page.search-hint-item.addingBreadcrumbs') },
];

const cancelFormModalText = computed(() => {
  let title = 'Отменить добавление подсказки?';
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

function cancelClicked() {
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

  let successToastText = translate('page.search-hint-item.toastCreated');
  let errorToastText = translate('page.search-hint-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.search-hint-item.toastUpdated');
      errorToastText = translate('page.search-hint-item.toastErrorUpdated');

      await api.cms.searchHint.updateSearchHint(id as string, form.value);
    } else {
      await api.cms.searchHint.createSearchHint(form.value);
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
  const { id } = route.params;

  fetchLocaleOptions(composableParams);

  if (id !== CREATE_MODE) {
    try {
      isLoading.value = true;

      const { data } = await api.cms.searchHint.getSearchHint(id as string);
      // @ts-ignore
      form.value = data;
    } catch (error) {
      // eslint-disable-next-line no-console
      console.log(error);
    } finally {
      isLoading.value = false;
    }
  }

  setEditedData(form.value);
});

</script>

<style scoped lang="scss">
.search-hint-item {
  &__columns {
    display: grid;
    gap: 64px;
    grid-template-columns: 1fr 1fr;
  }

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
    align-items: flex-end;
  }
}
</style>
