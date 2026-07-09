<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    without-background
    :is-create-page="!isEdit"
    @save="onSave"
    @cancel="onCancel"
  >
    <div :class="b('island')">
      <formInput
        :label="$t('page.payment-services-item.name')"
        :class="b('item')"
        :rules="rules.name"
        :error-message="errorMessages['name']"
        v-model:value="form.name"
        @blur="validationTouch('name')"
      />

      <div :class="b('description')">{{ $t('page.payment-services-item.description') }}</div>

      <formInput
        :label="$t('page.payment-services-item.shopId')"
        :class="b('item')"
        :hint="$t('page.payment-services-item.shopIdHint')"
        :rules="rules.shopId"
        :error-message="errorMessages['shopId']"
        v-model:value="form.shopId"
        @blur="validationTouch('shopId')"
      />

      <formInput
        :label="$t('page.payment-services-item.secretKey')"
        :class="b('item')"
        :hint="$t('page.payment-services-item.secretKeyHint')"
        :rules="rules.secretKey"
        :error-message="errorMessages['secretKey']"
        v-model:value="form.secretKey"
        @blur="validationTouch('secretKey')"
      />
    </div>

    <div :class="b('island')">
      <formSelect
        :label="$t('page.payment-services-item.type')"
        :class="b('item')"
        :options="authenticationTypes"
        v-model:value="form.authenticationType"
      />

      <formSelect
        :label="$t('page.payment-services-item.locale')"
        :class="b('item')"
        :async-options-composable="useLocaleOptions"
        v-model:value="form.locale"
      />

      <formSelect
        :label="$t('page.payment-services-item.legalEntity')"
        :class="b('item')"
        :async-options-composable="useLegalEntitiesOptions"
        v-model:value="form.legalEntityId"
        @select="onSelectLegalEntity"
      />

      <formInput
        :label="$t('page.payment-services-item.urlApi')"
        :class="b('item')"
        v-model:value="form.apiUrl"
      />

      <formInput
        :label="$t('page.payment-services-item.algorithm')"
        :class="b('item')"
        v-model:value="form.pollingAlgorithmType"
      />

      <formInput
        :label="$t('page.payment-services-item.status')"
        :class="b('item')"
        v-model:value="form.pollingDelay"
      />

      <formInput
        :label="$t('page.payment-services-item.invoce')"
        :class="b('item')"
        v-model:value="form.invoiceExpired"
      />

      <formSelect
        :label="$t('page.payment-services-item.hold')"
        :class="b('item')"
        :options="holdOptions"
        v-model:value="form.isHolding"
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
import { formSelect } from '@/components/form/select';
import { useStyle } from '@/utils/style.ts';
import { initVuelidate } from '@/utils/validations';
import api from '@/api';
import { useStatusToastStore } from '@/features/base/status-toast';
import { FormSelectOption } from '@/components/form/select/model';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { authenticationTypes, holdOptions } from './model';
import { useLocaleOptions } from '@/composables/async-data-options/useLocaleOptions';
import { useLegalEntitiesOptions } from '@/composables/async-data-options/useLegalEntitesOptions';

const { b } = useStyle('legal-entites');

const toastStore = useStatusToastStore();

const route = useRoute();
const router = useRouter();

const form = ref({
  name: '',
  authenticationType: '',
  apiUrl: '',
  pollingAlgorithmType: null,
  pollingDelay: null,
  legalEntityName: '',
  legalEntityId: '',
  shopId: '',
  activity: false,
  secretKey: '',
  invoiceExpired: null,
  isHolding: false,
  locale: '',
});

const isLoading = ref(false);
const isCancelModalVisible = ref(false);

const rules = {
  shopId: ['required'],
  name: ['required'],
  secretKey: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const cancelFormModalText = computed(() => {
  let title = 'Отменить создание платежного шлюза?';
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

  let successToastText = translate('page.payment-services-item.toastCreated');
  let errorToastText = translate('page.payment-services-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    if (id !== CREATE_MODE) {
      successToastText = translate('page.payment-services-item.toastUpdated');
      errorToastText = translate('page.payment-services-item.toastErrorUpdated');

      // @ts-ignore
      await api.payment.paymentGate.updatePaymentGate(Number(id), form.value);
    } else {
      // @ts-ignore
      await api.payment.paymentGate.postPaymentGate(form.value);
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

function onSelectLegalEntity(data: FormSelectOption) {
  form.value.legalEntityName = data.label;
}

onMounted(async () => {
  const { id } = route.params;

  if (id !== CREATE_MODE) {
    const { data } = await api.payment.paymentGate.getPaymentGateById(Number(id));

    // @ts-ignore
    form.value = data;
  }

  setEditedData(form.value);
});

</script>

<style scoped lang="scss">
.legal-entites {
  &__island {
    padding: 24px;
    background-color: color('white');
    box-shadow: 0px 0px 16px 0px rgba(0, 0, 0, 0.07);
    border-radius: 12px;

    &:not(:last-child) {
      margin-bottom: 32px;
    }
  }

  &__item {
    max-width: 640px;

    &:not(:last-child) {
      margin-bottom: 24px;
    }
  }

  &__description {
    @include fontBold16;

    margin-bottom: 24px;
  }
}
</style>
