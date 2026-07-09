<template>
  <div :class="b('cnt')">
    <catalogTemplatePageItem
      :is-disabled-save-button="!isValidForm"
      :is-loading="isLoading"
      :is-create-page="!isEdit"
      @save="onSave"
      @cancel="onCancel"
    >
      <div :class="b('main-form')">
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
        <formSelect
          v-model:value="form.method"
          :label="$t('page.status-model-item.method')"
          :error-message="errorMessages['method']"
          :class="b('item')"
          :rules="rules.method"
          :options="statusMethodOptions"
          @blur="validationTouch('method')"
        />
        <formSelect
          v-model:value="form.type"
          :label="$t('page.status-model-item.type')"
          :error-message="errorMessages['type']"
          :class="b('item')"
          :rules="rules.type"
          :options="typeOptions"
          @blur="validationTouch('type')"
        />

        <formSwitcher
          :label="$t('page.status-model-item.activity')"
          v-model:value="form.active"
        />
      </div>
    </catalogTemplatePageItem>

    <div :class="b('draw-cnt')">
      <vueFlow
        :initial-nodes="initialNodes"
        :initial-edges="initialEdges"
        ref="refVueFlow"
      />
    </div>

    <cancelFormModal
      v-if="isCancelModalVisible"
      v-model:visible="isCancelModalVisible"
      :title="cancelFormModalText.title"
      :subtitle="cancelFormModalText.subtitle"
      @cancel="goBack"
      @continue="isCancelModalVisible = false"
    />

    <modalDialog
      v-if="isErrorModalVisible"
      max-width="540px"
      v-model:visible="isErrorModalVisible"
    >
      <div :class="b('error-modal')">
        <div :class="b('error-modal-title')">
          Невозможно сохранить статусную модель
        </div>
        <div :class="b('error-modal-subtitle')">
          {{ modalError }}
        </div>

        <div :class="b('error-modal-actions')">
          <formButton
            :view="FormButtonViews.tertiary"
            @click="isErrorModalVisible = false"
          >Закрыть</formButton>
        </div>
      </div>
    </modalDialog>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { Edge } from '@vue-flow/core';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n.ts';
import { CREATE_MODE } from '@/router/model.ts';
import { initVuelidate } from '@/utils/validations';
import { useStyle } from '@/utils/style.ts';
import { formSelect } from '@/components/form/select';
import { useLocaleOptions } from '@/composables/async-data-options/useLocaleOptions.ts';
import { composableParams } from '@/pages/administration/order-settings/model.ts';
import { FormSelectOption, FormSelectOptionType } from '@/components/form/select/model.ts';
import { LocaleDto } from '@/api/generated/locale';
import {
  statusMethodOptions,
  StatusMethod,
  StatusPickUpType,
  statusTypeOptions,
} from '@/pages/administration/status-models/item/model.ts';
import { formSwitcher } from '@/components/form/switcher';
import { vueFlow } from '@/pages/administration/status-models/item/components/vue-flow';
import api from '@/api';
import {
  StatusModel,
  StatusModelSettingsRequest,
  StatusModelSettingsRequestMethodEnum, StatusModelSettingsRequestTypeEnum,
} from '@/api/generated/oms';
import { useStatusToastStore } from '@/features/base/status-toast';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { FlowNode, ModelUi } from '@/pages/administration/status-models/item/components/vue-flow/model.ts';
import { modalDialog } from '@/components/modal/dialog';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { FormButtonViews } from '@/components/form/button/model.ts';
import { formButton } from '@/components/form/button';
import { useVueFlowStore } from '@/pages/administration/status-models/item/components/vue-flow/store.ts';

const { b } = useStyle('status-model-item');

const toastStore = useStatusToastStore();
const store = useVueFlowStore();

const route = useRoute();
const router = useRouter();
const isCancelModalVisible = ref(false);
const isErrorModalVisible = ref(false);
const modalError = ref('');
const isLoading = ref(false);
const refVueFlow = ref<InstanceType<typeof vueFlow> | null>(null);
const initialNodes = ref<FlowNode[]>([]);
const initialEdges = ref<Edge[]>([]);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const form = ref({
  id: '',
  method: '',
  type: '',
  active: true,
  locale: {
    countryId: '',
    baseStoreId: '',
  },
  _locale: '',
});

const rules = {
  _locale: ['required'],
  method: ['required'],
  type: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);
const { setEditedData, isEdited } = useIsEditedForm();

onMounted(async () => {
  const { id } = route.params;

  if (id !== CREATE_MODE) {
    const { data } = await api.administration.statusModel.getById1(Number(id));

    // @ts-ignore
    form.value = data;
    // @ts-ignore
    // eslint-disable-next-line no-underscore-dangle
    form.value._locale = `${data.locale?.baseStoreId} - ${data.locale?.countryId}`;

    initialNodes.value = (data.modelUi as ModelUi).nodes;
    initialEdges.value = (data.modelUi as ModelUi).edges;

    store.setEntityActions((data.modelUi as ModelUi).entityActions || {});
  }

  setEditedData(form.value);
});

const cancelFormModalText = computed(() => {
  let title = 'Отменить создание статусной модели?';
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

const typeOptions = computed(() => {
  if (form.value.method === StatusMethod.delivery) {
    return statusTypeOptions.filter((type) => type.value === StatusPickUpType.SHIP_FROM_STORE);
  }

  if (form.value.method === StatusMethod.pickup) {
    return statusTypeOptions.filter((type) => [StatusPickUpType.BOOKING, StatusPickUpType.SHIP_TO_STORE].includes(type.value));
  }

  return [];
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

async function onSave() {
  if (!touchForm()) {
    return;
  }

  const vueFlowData = refVueFlow.value?.getServerData();

  if (vueFlowData?.error) {
    isErrorModalVisible.value = true;
    modalError.value = vueFlowData?.error;
    return;
  }

  if (!vueFlowData?.model.items?.length) {
    isErrorModalVisible.value = true;
    modalError.value = 'Необходимо нарисовать статусную модель';
    return;
  }

  let successToastText = translate('page.order-statuses-item.toastCreated');
  let errorToastText = translate('page.order-statuses-item.toastErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    const formPayload: StatusModelSettingsRequest = {
      locale: form.value.locale,
      method: form.value.method as StatusModelSettingsRequestMethodEnum,
      type: form.value.type as StatusModelSettingsRequestTypeEnum,
      active: form.value.active,
      model: vueFlowData?.model as StatusModel,
      modelUi: vueFlowData?.modelUi as ModelUi,
    };

    if (id !== CREATE_MODE) {
      successToastText = translate('page.order-statuses-item.toastUpdated');
      errorToastText = translate('page.order-statuses-item.toastErrorUpdated');

      await api.administration.statusModel.update1(Number(id), formPayload);
    } else {
      await api.administration.statusModel.create1(formPayload);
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

function onCancel() {
  setEditedData(form.value);

  if (isEdited.value) {
    isCancelModalVisible.value = true;
  } else {
    goBack();
  }
}

function goBack() {
  router.back();
}
</script>

<style scoped lang="scss">
.status-model-item {
  &__main-form {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  &__cnt {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  &__draw-cnt {
    flex: 1;
    margin-top: 24px;
  }

  &__error-modal {
    text-align: center;
    padding: 56px 8px;
  }

  &__error-modal-title {
    @include fontBold20;
    margin-bottom: 8px;
  }

  &__error-modal-subtitle {
    @include font16;
    margin-bottom: 36px;
  }
}
</style>
