<template>
  <catalogTemplatePageItem
    :is-disabled-save-button="!isValidForm"
    :is-loading="isLoading"
    without-background
    @save="onSave"
    @cancel="onCancel"
  >
    <template #actions>
      <formButton
        :view="FormButtonViews.tertiary"
        :is-loading="isSessionLoading"
        icon="login"
        @click="startSession"
      >
        {{ $t('page.clients-list-item.loginAsClient') }}
      </formButton>
    </template>

    <iframeBrowser
      v-if="session && isBrowserOpen"
      v-model:visible="isBrowserOpen"
      :minutes="session.minutes"
      :seconds="session.seconds"
      :iframe-url="composedStoreUrl"
      :username='username'
      :phone-number="form.phone"
      auto-close
      @cancel="isBrowserOpen = false"
      @update:visible="terminateSession"
    />

    <div :class="b('island')">
      <div :class="b('columns')">
        <div :class="b('column')">
          <formInput
            v-model:value="form.id"
            :class="b('item')"
            label="ID"
            disabled
          />

          <formInput
            v-model:value="form.lastName"
            :label="$t('page.clients-list-item.lastName')"
            :placeholder="$t('page.clients-list-item.inputLastName')"
            :class="b('item')"
          />

          <formInput
            v-model:value="form.firstName"
            :label="$t('page.clients-list-item.firstName')"
            :placeholder="$t('page.clients-list-item.inputFirstName')"
            :class="b('item')"
            :rules="rules.firstName"
            :error-message="errorMessages['firstName']"
            @blur="validationTouch('firstName')"
          />

          <formInput
            v-model:value="form.middleName"
            :label="$t('page.clients-list-item.middleName')"
            :placeholder="$t('page.clients-list-item.inputMiddleName')"
            :class="b('item')"
          />

          <formDatepicker
            v-model:value="form.birthDate"
            :label="$t('page.clients-list-item.birthday')"
            :placeholder="$t('page.clients-list-item.datePlaceholder')"
            :class="b('item')"
            :rules="rules.birthDate"
            :error-message="errorMessages['birthDate']"
            @blur="validationTouch('birthDate')"
          />

          <div :class="b('radio-buttons')">
            <formLabel
              :label="$t('page.clients-list-item.sex')"
              :size="FormLabelSize.medium"
              is-required
            />
            <div :class="b('radio-buttons-items')">
              <formRadio
                v-model:value="form.gender"
                :model-value="UserUpdateDtoGenderEnum.Male"
                label="Мужской"
              />
              <formRadio
                v-model:value="form.gender"
                :model-value="UserUpdateDtoGenderEnum.Female"
                label="Женский"
              />
            </div>
            <formError
              v-if="errorMessages['sex']"
              :text="errorMessages['sex']"
            />
          </div>
        </div>

        <div :class="b('column')">
          <formInput
            v-model:value="form.phone"
            :label="$t('page.clients-list-item.phone')"
            :placeholder="$t('page.clients-list-item.inputPhone')"
            :class="b('item')"
            mask="phone"
            :rules="rules.phone"
            :error-message="errorMessages['phone']"
            @blur="validationTouch('phone')"
          />

          <formInput
            v-model:value="form.email"
            label="Email"
            :placeholder="$t('page.clients-list-item.inputEmail')"
            :class="b('item')"
            disabled
          />

          <formSelect
            v-model:value="form.locale"
            :label="$t('page.clients-list-item.locale')"
            :async-options-composable="useLocaleOptions"
            :async-composable-params="localeParams"
            :error-message="errorMessages['locale']"
            :class="b('item')"
            :disabled="isEdit"
            :rules="rules.locale"
            @blur="validationTouch('locale')"
            @select="onSelectLocale"
          />

          <formSwitcher
            :class="b('activity-switcher')"
            v-model:value="form.blocked"
            data-selenium-id="blocking"
            :label="$t('page.clients-list-item.blockClient')"
          />
        </div>
      </div>
    </div>
  </catalogTemplatePageItem>

  <cancelFormModal
    v-if="isCancelModalVisible"
    v-model:visible="isCancelModalVisible"
    @cancel="goBack"
    @continue="isCancelModalVisible = false"
  />
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStyle } from '@/utils/style';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n';
import { CREATE_MODE } from '@/router/model';
import { initVuelidate } from '@/utils/validations';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { useLocaleOptions } from '@/composables/async-data-options/useLocaleOptions';
import { formInput } from '@/components/form/input';
import { formDatepicker } from '@/components/form/datepicker';
import { formSelect } from '@/components/form/select';
import { useStatusToastStore } from '@/features/base/status-toast';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { formError } from '@/components/form/error';
import { formRadio } from '@/components/form/radio';
import { formLabel } from '@/components/form/label';
import { FormLabelSize } from '@/components/form/label/model';
import { formButton } from '@/components/form/button';
import { FormButtonViews } from '@/components/form/button/model';
import { DictionaryParams, FormSelectOption, FormSelectOptionType } from '@/components/form/select/model';
import { LocaleDto } from '@/api/generated/locale';
import { iframeBrowser } from './browser';
import { UserUpdateDto, UserUpdateDtoGenderEnum } from '@/api/generated/userAuth';
import { formatDate } from '@/helpers/date';
import { logger } from '@/utils/logger';
import { notEmptyString } from '@/helpers';
import { getRemainingTimer } from '@/composables/misc/countdown-timer';
import { ExternalSession, storeUrlMap } from './model';
import { formSwitcher } from '@/components/form/switcher';
import api from '@/api';
import { useUserStore } from '@/store/user.ts';

const maxSessionMinutes = 29;
const maxSessionSeconds = 59;

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();

const rules = {
  firstName: ['required'],
  birthDate: ['required'],
  gender: ['required'],
  locale: ['required'],
  phone: ['required', 'phone'],
};

const form = ref<UserUpdateDto & {
  id?: string
  phone?: string
  locale?: string
  blocked?: boolean
}>({});

const session = ref<ExternalSession | null>(null);
const isSessionLoading = ref(false);
const isBrowserOpen = ref(false);

const isLoading = ref(false);
const isCancelModalVisible = ref(false);

const initPhone = ref();

const username = computed((): string | undefined => {
  const { lastName, firstName, middleName } = form.value;
  const parts = [lastName, firstName, middleName].filter(notEmptyString);
  if (parts.length === 0) {
    return;
  }

  // eslint-disable-next-line
  return parts.join(' ');
});

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const storeUrl = computed((): string | undefined => {
  const storeId = form.value.bs as string;
  return storeUrlMap.get(storeId);
});

const isPhoneChanged = computed(() => {
  const currentPhone = form.value.phone?.replace(/[^\d+]/g, '');
  const serverPhone = initPhone.value.replace(/[^\d+]/g, '');

  return currentPhone !== serverPhone;
});

const composedStoreUrl = computed((): string | undefined => {
  if (!storeUrl.value) {
    return;
  }

  const accessToken = session.value?.accessToken;
  if (!accessToken) {
    return;
  }

  const composedStoreUrl = new URL(storeUrl.value);
  composedStoreUrl.searchParams.set('access-token', accessToken);

  if (session.value?.adminToken) {
    composedStoreUrl.searchParams.set('admin-token', session.value?.adminToken);
  }

  // eslint-disable-next-line
  return composedStoreUrl.toString();
});

const toastStore = useStatusToastStore();
const { setEditedData, isEdited } = useIsEditedForm();

const { b } = useStyle('clients-list-item');

const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate<
  UserUpdateDto,
  Partial<typeof rules>
>(rules, form);

onMounted(async () => {
  await loadUser();
  setEditedData(form.value);
});

const localeParams: Required<DictionaryParams> = {
  keyValue(record) {
    const { baseStoreId, countryId } = record as LocaleDto;
    return [baseStoreId.toLowerCase(), countryId.toLowerCase()].join(' - ');
  },
};

async function startSession() {
  const userId = form.value.id;
  if (!userId) {
    return;
  }

  if (!storeUrl.value) {
    toastStore.addToast({
      title: translate('page.clients-list-item.storeNotFoundError'),
      isError: true,
    });
    return;
  }

  try {
    isSessionLoading.value = true;

    const response = (await api.userAuth.admin.createAccessToken(userId)).data;
    if (!response.accessToken || !response.expiresAt) {
      throw new Error('Ошибка открытия сессии');
    }

    const timer = getRemainingTimer(response.expiresAt);
    if (timer.isExpired) {
      throw new Error('Таймер уже истек');
    }

    await userStore.fetchRefresh();

    session.value = {
      accessToken: response.accessToken,
      adminToken: userStore.accessToken,
      // Ограничение таймера на клиентской сторона в 30 мин
      // тк время жизни токена может быть больше или меньше
      minutes: Math.min(timer.minutes, maxSessionMinutes),
      seconds: Math.max(timer.seconds, maxSessionSeconds),
    };

    isBrowserOpen.value = true;
  } catch (error) {
    toastStore.addToast({
      title: translate('page.clients-list-item.sessionOpenError'),
      isError: true,
    });
    logger.error(error);
  } finally {
    isSessionLoading.value = false;
  }
}

function terminateSession() {
  // TODO: требуется вызывать некий метод
  // либо вызвать операцию непосредственно
  // на самом iFrame
  session.value = null;
  // Запросим обновление пользователя
  // т.к. в рамках удаленной сессии могли вноситься
  // изменения в данные пользователя
  loadUser();
}

async function loadUser() {
  try {
    isLoading.value = true;

    const userId = route.params.id as string;
    const { data } = await api.userAuth.admin.getUser(userId);

    initPhone.value = data.phone;

    Object.assign(form.value, data, {
      locale: [
        data.bs?.toLowerCase(),
        data.country?.toLowerCase(),
      ].join(' - '),
    });
  } catch (error) {
    logger.error('Ошибка загрузки клиента', error);
  } finally {
    isLoading.value = false;
  }
}

async function onSave() {
  if (!touchForm()) {
    return;
  }

  isLoading.value = true;

  try {
    const userId = route.params.id as string;

    await api.userAuth.admin.updateUser(userId, {
      ...form.value,
      birthDate: formatDate(form.value.birthDate, 'YYYY-MM-DD'),
    });

    if (isPhoneChanged.value) {
      const phone = form.value.phone?.replace(/[^\d+]/g, '');

      await api.userAuth.admin.updateUserPhone(userId, {
        phone,
      });
    }

    await api.userAuth.admin.updateUserBlockInformation(userId, {
      isBlocked: !!form.value.blocked,
    });

    toastStore.addToast({
      title: translate('page.clients-list-item.userUpdated'),
    });

    goBack();
  } catch (error) {
    logger.error('Ошибка сохранения клиента', error);

    toastStore.addToast({
      title: translate('page.clients-list-item.userErrorUpdated'),
      isError: true,
    });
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

function onSelectLocale(option: FormSelectOptionType) {
  if (!option) {
    delete form.value.country;
    delete form.value.bs;
    return;
  }

  const locale = (option as FormSelectOption).data as LocaleDto;
  form.value.country = locale.countryId.toLowerCase();
  form.value.bs = locale.baseStoreId;
}

</script>

<style scoped lang="scss">
$block: clients-list-item;

.#{$block} {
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

  &__identic-error {
    @include font12;
    line-height: 12px;
    color: color(tertiary-hover-destroy);
    margin: 0;
    position: relative;
    top: -20px;
  }

  &__radio-buttons {
    margin-bottom: 24px;
    display: grid;
    gap: 16px;
  }

  &__radio-buttons-items {
    display: flex;
    gap: 40px;
    align-items: center;
  }

  &__radio-title {
    @include font16;
  }
}
</style>
