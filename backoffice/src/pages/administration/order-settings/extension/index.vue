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
        <formSelect
          v-model:value="form._locale"
          :label="$t('page.order-settings-extension.locale')"
          :error-message="errorMessages['_locale']"
          :class="b('item')"
          :rules="rules._locale"
          :async-options-composable="useLocaleOptions"
          :async-composable-params="composableParams"
          @blur="validationTouch('_locale')"
          @select="onSelectLocale"
        />

        <div :class="b('row')">
          <div :class="b('label')">{{ $t('page.order-settings-extension.maxExtensionDays') }}</div>

          <formInput
            v-model:value="form.maxExtensionDays"
          />
        </div>

        <div :class="b('row')">
          <div :class="b('label')">{{ $t('page.order-settings-extension.extensionCount') }}</div>

          <formInput
            v-model:value="form.extensionCount"
          />
        </div>

        <div :class="b('row')">
          <div :class="b('label')">{{ $t('page.order-settings-extension.shelfLife') }}</div>

          <formInput
            v-model:value="form.storagePeriod"
          />
        </div>

        <formSwitcher
          v-model:value="form.active"
          :label="$t('page.order-settings-extension.activity')"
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
import { LocaleDto } from '@/api/generated/locale';
import { initVuelidate } from '@/utils/validations';
import { useStatusToastStore } from '@/features/base/status-toast';
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { FormSelectOption, FormSelectOptionType } from '@/components/form/select/model';
import { useLocaleOptions } from '@/composables/async-data-options/useLocaleOptions';
import { formSwitcher } from '@/components/form/switcher';
import { composableParams } from '@/pages/administration/order-settings/model';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';

const { b } = useStyle('order-settings-extension');

const route = useRoute();
const router = useRouter();
const toastStore = useStatusToastStore();

const isLoading = ref(false);
const isCancelModalVisible = ref(false);

const form = ref({
  maxExtensionDays: 0,
  extensionCount: 0,
  storagePeriod: 0,
  active: true,
  locale: {
    countryId: '',
    baseStoreId: '',
  },
  _locale: '',
});

const rules = {
  maxExtensionDays: ['required'],
  extensionCount: ['required'],
  _locale: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const { setEditedData, isEdited } = useIsEditedForm();

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const cancelFormModalText = computed(() => {
  let title = 'Отменить создание настроек продления заказа?';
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

function onSelectLocale(option: FormSelectOptionType) {
  if (!option) {
    form.value.locale.countryId = '';
    form.value.locale.baseStoreId = '';
    return;
  }

  const data = (option as FormSelectOption).data as LocaleDto;

  if (data) {
    form.value.locale.countryId = data.countryId;
    form.value.locale.baseStoreId = data.baseStoreId;
  }
}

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

  let successToastText = translate('page.order-settings-extension.toastCreated');
  let errorToastText = translate('page.order-settings-extension.toastErrorCreated');

  try {
    isLoading.value = true;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { _locale, ...data } = form.value;

    if (isEdit.value) {
      const { id } = route.params;
      successToastText = translate('page.order-settings-extension.toastUpdated');
      errorToastText = translate('page.order-settings-extension.toastErrorUpdated');

      await api.administration.extension.update3(Number(id), data);
    } else {
      await api.administration.extension.create3(data);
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
  const { id } = route.params;

  if (id !== CREATE_MODE) {
    try {
      isLoading.value = true;
      const { id } = route.params;

      const { data } = await api.administration.extension.getById3(Number(id));

      // TODO: нужно настроить обязательность возвращаемых полей с бека
      // @ts-ignore
      form.value = data;
      // @ts-ignore
      // eslint-disable-next-line no-underscore-dangle
      form.value._locale = `${data.locale.baseStoreId} - ${data.locale.countryId}`;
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
