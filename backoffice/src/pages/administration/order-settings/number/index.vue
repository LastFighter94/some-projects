<template>
  <catalogTemplatePageItem
    :is-loading="isLoading"
    :is-disabled-save-button="!isValidForm"
    :is-create-page="!isEdit"
    without-background
    @cancel="onClickCancel"
    @save="saveClicked"
  >
    <div :class="b('columns')">
      <div :class="b('column')">
        <formInput
          :value="form.id"
          :label="$t('page.order-settings-number.id')"
          tooltip-text="1"
          :class="b('item')"
          :error-message="errorMessages['name']"
          :rules="rules.name"
          disabled
          :placeholder="$t('page.order-settings-number.idPlaceholder')"
          @blur="validationTouch('name')"
        />

        <formInput
          :value="form.name"
          :label="$t('page.order-settings-number.name')"
          :class="b('item')"
          :error-message="errorMessages['name']"
          :rules="rules.name"
          disabled
          :placeholder="$t('page.order-settings-number.enterName')"
          @blur="validationTouch('name')"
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

        <formSelect
          v-model:value="form.method"
          :label="$t('page.order-settings-number.method')"
          :error-message="errorMessages['method']"
          :rules="rules.method"
          :class="b('item')"
          :options="Object.values(methodOptions)"
          @blur="validationTouch('method')"
        />

        <formSelect
          v-model:value="form.type"
          :label="$t('page.order-settings-number.type')"
          :error-message="errorMessages['type']"
          :rules="rules.type"
          :class="b('item')"
          :options="Object.values(typeOptions)"
          @blur="validationTouch('type')"
        />
      </div>
      <div :class="b('column')">
        <formSelect
          v-model:value="form.platform"
          :label="$t('page.order-settings-number.platform')"
          :error-message="errorMessages['platform']"
          :rules="rules.platform"
          :class="b('item')"
          :options="Object.values(platformOptions)"
          @blur="validationTouch('platform')"
        />

        <formSelect
          v-model:value="form.deliveryService"
          :label="$t('page.order-settings-number.deliveryService')"
          :class="b('item')"
          :options="Object.values(deliveryServiceOptions)"
        />

        <div :class="b('row')">
          <div :class="b('label')">{{ $t('page.order-settings-number.prefix') }}</div>

          <formInput
            v-model:value="form.prefix"
          />
        </div>

        <formCheckbox
          :label="$t('page.order-settings-number.orderNumberWithinMultiCart')"
          v-model:value="form.orderNumberWithinMultiCart"
          :class="b('item')"
        />

        <div class="textarea">
          <div :class="b('row')">
            <formLabel
              :label="$t('page.order-settings-number.varibles')"
            />

            <div :class="b('hint')" @click="isVariblesModalVisible = true">Переменные</div>
          </div>

          <formTextarea
            v-model:value="form.mask"
            placeholder=""
          />
        </div>
      </div>
    </div>
  </catalogTemplatePageItem>

  <variblesModal
    v-if="isVariblesModalVisible"
    v-model:visible="isVariblesModalVisible"
    :items="maskItems"
    @select="onSelectPrefix"
  />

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
import { computed, ref, onMounted, watch } from 'vue';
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
import { formCheckbox } from '@/components/form/checkbox';
import { formTextarea } from '@/components/form/textarea';
import { formLabel } from '@/components/form/label';
import { useLocaleOptions } from '@/composables/async-data-options/useLocaleOptions';
import { composableParams } from '@/pages/administration/order-settings/model';
import { variblesModal } from './variables';
import { methodOptions, typeOptions, deliveryServiceOptions, platformOptions } from '../model';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { NumberSettingsDtoMethodEnum, NumberSettingsDtoTypeEnum, NumberSettingsRequestPlatformEnum } from '@/api/generated/oms';

const { b } = useStyle('order-settings-number');

const route = useRoute();
const router = useRouter();
const toastStore = useStatusToastStore();

const isLoading = ref(false);
const isVariblesModalVisible = ref(false);
const isCancelModalVisible = ref(false);
const maskItems = ref<{ [key: string]: string }>();

const form = ref({
  name: '',
  id: '',
  method: NumberSettingsDtoMethodEnum.Delivery,
  type: NumberSettingsDtoTypeEnum.Booking,
  prefix: '',
  orderNumberWithinMultiCart: false,
  deliveryService: undefined,
  platform: NumberSettingsRequestPlatformEnum.Web,
  mask: '',
  locale: {
    countryId: '',
    baseStoreId: '',
  },
  _locale: '',
});

const { setEditedData, isEdited } = useIsEditedForm();

const rules = {
  name: ['required'],
  method: ['required'],
  type: ['required'],
  platform: ['required'],
  _locale: ['required'],
};

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(rules, form);

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const computedName = computed(() => {
  return [form.value.locale.baseStoreId, form.value.type, form.value.method, form.value.platform, form.value.deliveryService];
});

watch(computedName, () => {
  const items = [
    `${form.value.locale.countryId}-${form.value.locale.baseStoreId}`,
    methodOptions[form.value.method].label,
    typeOptions[form.value.type].label,
    platformOptions[form.value.platform].label,
    // @ts-ignore
    deliveryServiceOptions?.[form.value.deliveryService]?.label,
  ];

  form.value.name = items.filter((item) => item && item !== '-').join('-');
}, { immediate: true });

const cancelFormModalText = computed(() => {
  let title = 'Отменить создание правила формирования номера заказа?';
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

function onSelectPrefix(prefix: string) {
  form.value.mask += prefix;
}

function onSelectLocale(option: FormSelectOptionType) {
  if (!option) {
    form.value.locale.countryId = '';
    form.value.locale.baseStoreId = '';
    return;
  }

  const data = (option as FormSelectOption).data as LocaleDto;

  if (data) {
    form.value.locale.countryId = data.countryId.toLowerCase();
    form.value.locale.baseStoreId = data.baseStoreId.toLowerCase();
  }
}

function onClickCancel() {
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

  let successToastText = translate('page.order-settings-number.toastCreated');
  let errorToastText = translate('page.order-settings-number.toastErrorCreated');

  try {
    isLoading.value = true;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { _locale, ...data } = form.value;

    if (isEdit.value) {
      const { id } = route.params;

      successToastText = translate('page.order-settings-number.toastUpdated');
      errorToastText = translate('page.order-settings-number.toastErrorUpdated');

      await api.administration.number.update2(Number(id), data);
    } else {
      await api.administration.number.create2(data);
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

async function loadPage() {
  const { id } = route.params;

  if (id !== CREATE_MODE) {
    try {
      isLoading.value = true;
      const { id } = route.params;

      const { data } = await api.administration.number.getById2(Number(id));

      // TODO: нужно настроить обязательность возвращаемых полей с бека
      // @ts-ignore
      form.value = data;
      // @ts-ignore
      // eslint-disable-next-line no-underscore-dangle
      form.value._locale = `${data.locale.baseStoreId.toLowerCase()} - ${data.locale.countryId.toLowerCase()}`;
    } catch (error) {
      // eslint-disable-next-line
      console.log(error);
    } finally {
      isLoading.value = false;
    }
  }
  setEditedData(form.value);
}

async function loadMasks() {
  try {
    const { data } = await api.administration.number.getMaskParts();

    maskItems.value = data;
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  }
}

onMounted(() => {
  loadMasks();
  loadPage();
});
</script>

<style scoped lang="scss">
.order-settings-number {
  &__columns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  &__column {
    padding: 24px;
    background-color: color('white');
    border-radius: 12px;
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
