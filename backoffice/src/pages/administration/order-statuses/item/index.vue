<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    :is-create-page="!isEdit"
    @save="onSave"
    @cancel="onCancel"
  >
    <div :class="b('columns')">
      <div :class="b('column')">
        <formInput
          v-model:value="form.id"
          :label="$t('page.order-statuses-item.id')"
          :placeholder="$t('page.order-statuses-item.generated')"
          disabled
          :class="b('item')"
        />

        <formSelect
          v-model:value="form.status"
          :class="b('item')"
          :label="$t('page.order-statuses-item.code')"
          :rules="rules.status"
          :error-message="errorMessages['status']"
          :placeholder="$t('page.order-statuses-item.enterPlaceholderValue')"
          :options="statusOptions"
          @blur="validationTouch('status')"
        />

        <formInput
          v-model:value="form.systemName"
          :class="b('item')"
          :label="$t('page.order-statuses-item.name')"
          :rules="rules.systemName"
          :error-message="errorMessages['systemName']"
          :placeholder="$t('page.order-statuses-item.enterPlaceholderName')"
          @blur="validationTouch('systemName')"
        />

        <formSelect
          v-model:value="form._locale"
          :label="$t('page.order-settings-number.locale')"
          :error-message="errorMessages['_locale']"
          :class="b('item')"
          :rules="rules._locale"
          :async-options-composable="useLocaleOptions"
          :async-composable-params="composableParams"
          @blur="validationTouch('_locale')"
          @select="onSelectLocale"
        />

        <formInput
          v-model:value="form.clientName"
          :class="b('item')"
          :label="$t('page.order-statuses-item.view')"
          :placeholder="$t('page.order-statuses-item.enterPlaceholderName')"
        />
      </div>
      <div :class="b('column')">
        <div :class="b('two-blocks')">
          <formInput
            :label="$t('page.order-statuses-item.bg')"
            v-model:value="form.backgroundColor"
            maxlength="6"
            is-color-picker
            tooltip-text="1"
          />

          <div :class="b('icon-wrapper')">
            <formSelect
              :label="$t('page.order-statuses-item.icon')"
              tooltip-text="1"
              v-model:value="form.icon"
              :options="iconOptions"
            />

            <uiIcon
              :name="form.icon"
              :class="b('icon-preview')"
            />
          </div>
        </div>

        <div :class="b('two-blocks')">
          <formInput
            :label="$t('page.order-statuses-item.fontColor')"
            v-model:value="form.fontColor"
            maxlength="6"
            is-color-picker
            tooltip-text="1"
          />
        </div>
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
import { formInput } from '@/components/form/input';
import { formSelect } from '@/components/form/select';
import { uiIcon } from '@/components/ui/icon';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import api from '@/api';
import { LocaleDto } from '@/api/generated/locale';
import { useStatusToastStore } from '@/features/base/status-toast';
import { useLocaleOptions } from '@/composables/async-data-options/useLocaleOptions';
import { composableParams } from '@/pages/administration/order-settings/model';
import { FormSelectOption, FormSelectOptionType } from '@/components/form/select/model';
import { StatusSettingsRequestStatusEnum } from '@/api/generated/oms';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { useIsEditedForm } from '@/composables/is-edited-form';

const { b } = useStyle('legal-entites');

const toastStore = useStatusToastStore();

const route = useRoute();
const router = useRouter();
const isCancelModalVisible = ref(false);

const form = ref({
  id: '',
  locale: {
    countryId: '',
    baseStoreId: '',
  },
  status: '',
  systemName: '',
  clientName: '',
  fontColor: '',
  icon: '',
  backgroundColor: '',
  _locale: '',
});

const isLoading = ref(false);

const iconOptions:FormSelectOption[] = [
  {
    label: 'Plus',
    value: 'plus',
  },
];

const rules = {
  _locale: ['required'],
  systemName: ['required'],
  status: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const statusOptions = computed<FormSelectOption[]>(() => {
  return Object.values(StatusSettingsRequestStatusEnum).map((status) => ({
    label: status,
    value: status,
  }));
});

const cancelFormModalText = computed(() => {
  let title = 'Отменить создание статуса?';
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

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.order-statuses-item.toastCreated');
  let errorToastText = translate('page.order-statuses-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    const formPayload = {
      locale: form.value.locale,
      status: form.value.status as StatusSettingsRequestStatusEnum,
      systemName: form.value.systemName,
      backgroundColor: form.value.backgroundColor,
      clientName: form.value.clientName,
      fontColor: form.value.fontColor,
      icon: form.value.icon,
    };

    if (id !== CREATE_MODE) {
      successToastText = translate('page.order-statuses-item.toastUpdated');
      errorToastText = translate('page.order-statuses-item.toastErrorUpdated');

      await api.administration.status.update(Number(id), formPayload);
    } else {
      await api.administration.status.create(formPayload);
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

  if (id !== CREATE_MODE) {
    const { data } = await api.administration.status.getById(Number(id));

    // @ts-ignore
    form.value = data;
    // @ts-ignore
    // eslint-disable-next-line no-underscore-dangle
    form.value._locale = `${data.locale?.baseStoreId} - ${data.locale?.countryId}`;
  }

  setEditedData(form.value);
});

</script>

<style scoped lang="scss">
.legal-entites {
  &__columns {
    display: grid;
    gap: 64px;
    grid-template-columns: 1fr 1fr;
  }

  &__item, &__two-blocks {
    margin-bottom: 24px;
  }

  &__two-blocks {
    display: grid;
    gap: 8px;
    grid-template-columns: 1fr 1fr;
  }

  &__icon-wrapper {
    display: grid;
    grid-template-columns: 1fr 46px;
    gap: 8px;
    align-self: flex-end;
  }

  &__icon-preview {
    padding: 13px;
    border: 1px solid color('secondary-gray-2');
    color: color('primary-blue');
    border-radius: 8px;
    align-self: flex-end;
  }
}
</style>
