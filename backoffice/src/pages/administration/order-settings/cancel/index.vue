<template>
  <catalogTemplatePageItem
    :is-loading="isLoading"
    :is-disabled-save-button="!isValidForm"
    :is-create-page="!isEdit"
    without-background
    @cancel="onCancel"
    @save="saveClicked"
  >
    <div :class="b('columns')">
      <div :class="b('column')">
        <formInput
          v-model:value="form.name"
          :label="$t('page.order-settings-cancel.name')"
          :class="b('item')"
          :error-message="errorMessages['name']"
          :rules="rules.name"
          :placeholder="$t('page.order-settings-cancel.enterName')"
          @blur="validationTouch('name')"
        />

        <formInput
          v-model:value="form.code"
          :label="$t('page.order-settings-cancel.code')"
          :class="b('item')"
          :error-message="errorMessages['code']"
          :rules="rules.code"
          @blur="validationTouch('code')"
        />

        <formSelect
          v-model:value="form.locales"
          :label="$t('page.order-settings-cancel.locale')"
          :error-message="errorMessages['locales']"
          :class="b('item')"
          :rules="rules.locales"
          is-multiple
          :options="localeOptions"
          :is-loading="isLoadingLocale"
          @blur="validationTouch('locales')"
        />

        <formSwitcher
          v-model:value="form.active"
          :class="b('item')"
          :label="$t('page.order-settings-cancel.activity')"
        />

        <formSwitcher
          v-model:value="form.showClient"
          :label="$t('page.order-settings-cancel.showClient')"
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
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { useStyle } from '@/utils/style.ts';
import api from '@/api';
import { initVuelidate } from '@/utils/validations';
import { useStatusToastStore } from '@/features/base/status-toast';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { formSwitcher } from '@/components/form/switcher';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { useLocaleOptions } from '@/composables/sync-data-options/useLocaleOptions';
import { composableParams } from '@/pages/content/model';
import { CancelReasonRequest } from '@/api/generated/oms';

const { b } = useStyle('order-settings-extension');

const route = useRoute();
const router = useRouter();
const toastStore = useStatusToastStore();

const isLoading = ref(false);
const isCancelModalVisible = ref(false);

const form = ref<CancelReasonRequest>({
  name: '',
  code: '',
  active: true,
  showClient: false,
  // @ts-ignore
  locales: [],
});

const rules = {
  name: ['required'],
  code: ['required'],
  locales: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();
const { isLoadingLocale, fetchLocaleOptions, localeOptions } = useLocaleOptions();

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const cancelFormModalText = computed(() => {
  let title = 'Отменить создание причины отмены заказа?';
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

async function saveClicked() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.order-settings-cancel.toastCreated');
  let errorToastText = translate('page.order-settings-cancel.toastErrorCreated');

  try {
    isLoading.value = true;

    if (isEdit.value) {
      const { id } = route.params;
      successToastText = translate('page.order-settings-cancel.toastUpdated');
      errorToastText = translate('page.order-settings-cancel.toastErrorUpdated');

      await api.administration.cancel.update4(Number(id), form.value);
    } else {
      await api.administration.cancel.create4(form.value);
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

onMounted(async () => {
  fetchLocaleOptions(composableParams);

  const { id } = route.params;

  if (id !== CREATE_MODE) {
    try {
      isLoading.value = true;

      const { id } = route.params;

      const { data } = await api.administration.cancel.getById4(Number(id));

      // TODO: нужно настроить обязательность возвращаемых полей с бека
      // @ts-ignore
      form.value = data;
    } catch (error) {
      // eslint-disable-next-line
      console.log(error);
    } finally {
      isLoading.value = false;
    }
  }

  setEditedData(form.value);
});
</script>

<style scoped lang="scss">
.order-settings-extension {
  &__columns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    background-color: color('white');
    border-radius: 12px;
    padding: 24px;
  }

  &__item {
    margin-bottom: 24px;
  }

  &__row {
    display: grid;
    align-items: center;
    grid-template-columns: 1fr 1fr;
    margin-bottom: 24px;
  }

  &__hint {
    text-align: right;
    cursor: pointer;
    color: color('primary-blue');
  }
}
</style>
