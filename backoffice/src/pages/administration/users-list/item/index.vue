<template>
  <catalogTemplatePageItem
    :is-create-page="!isEdit"
    :is-disabled-save-button="!isValidForm || !isPasswordsIdentical"
    :is-loading="isLoading"
    without-background
    @save="onSave"
    @cancel="onCancel"
  >
    <div :class="b('island')">
      <div :class="b('title')">{{ $t('page.users-list-item.personalData') }}</div>

      <div :class="b('columns')">
        <div :class="b('column')">
          <formInput
            v-model:value="form.id"
            label="ID"
            :placeholder="$t('page.users-list-item.willGenerated')"
            disabled
            :class="b('item')"
          />

          <formInput
            v-model:value="form.lastName"
            :label="$t('page.users-list-item.lastName')"
            :placeholder="$t('page.users-list-item.inputLastName')"
            :class="b('item')"
            allow-only-letters
          />

          <formInput
            v-model:value="form.firstName"
            :label="$t('page.users-list-item.firstName')"
            :placeholder="$t('page.users-list-item.inputFirstName')"
            :class="b('item')"
            :rules="rules.firstName"
            :error-message="errorMessages['firstName']"
            @blur="validationTouch('firstName')"
            allow-only-letters
          />

          <formInput
            v-model:value="form.middleName"
            :label="$t('page.users-list-item.middleName')"
            :placeholder="$t('page.users-list-item.inputMiddleName')"
            :class="b('item')"
            allow-only-letters
          />
        </div>

        <div :class="b('column')">
          <formInput
            v-model:value="form.login"
            :label="$t('page.users-list-item.login')"
            :placeholder="$t('page.users-list-item.inputValue')"
            :class="b('item')"
            :rules="rules.login"
            :error-message="errorMessages['login']"
            @blur="validationTouch('login')"
          />

          <formInput
            v-model:value="form.email"
            label="Email"
            :placeholder="$t('page.users-list-item.inputEmail')"
            :class="b('item')"
            :rules="rules.email"
            :error-message="errorMessages['email']"
            @blur="validationTouch('email')"
          />

          <formInput
            v-model:value="form.phone"
            :label="$t('page.users-list-item.phone')"
            :placeholder="$t('page.users-list-item.inputPhone')"
            :class="b('item')"
            :rules="rules.phone"
            mask="phone"
            :error-message="errorMessages['phone']"
            @blur="validationTouch('phone')"
          />

          <formDatepicker
            v-model:value="form.birthday"
            :label="$t('page.users-list-item.birthday')"
            :placeholder="$t('page.users-list-item.datePlaceholder')"
            :min-date="new Date(1920, 0, 1)"
            :max-date="new Date(new Date().getFullYear() - 14, 11, 31)"
            :class="b('item')"
          />
        </div>
      </div>
    </div>

    <div :class="b('island')">
      <div :class="b('title')">{{ $t('page.users-list-item.userSettings') }}</div>

      <div :class="b('columns')">
        <div :class="b('column')">
          <formSelect
            v-model:value="form.roles"
            :label="$t('page.users-list-item.group')"
            :class="b('item')"
            :options="roleOptions"
            :rules="rules.roles"
            :error-message="errorMessages['roles']"
            :is-loading="isLoadingRole"
            @blur="validationTouch('roles')"
          />

          <formSelect
            v-model:value="form.locales"
            :label="$t('page.users-list-item.locale')"
            :error-message="errorMessages['locales']"
            :class="b('item')"
            is-multiple
            :rules="rules.locales"
            :options="localeOptions"
            :is-loading="isLoadingLocale"
            @blur="validationTouch('locales')"
          />

          <formSwitcher
            v-model:value="form.active"
            :label="$t('page.users-list.activity')"
          />
        </div>

        <div :class="b('column')">
          <template v-if="!isEdit">
            <formInput
              v-model:value="form.password"
              :label="$t('page.users-list-item.password')"
              :placeholder="$t('page.users-list-item.inputPassword')"
              :class="b('item')"
              :type="FormInputTypes.password"
              :rules="rules.password"
              :error-message="errorMessages['password']"
              @blur="validationTouch('password')"
            />

            <formInput
              v-model:value="form.repeatPassword"
              :label="$t('page.users-list-item.repeatPassword')"
              :placeholder="$t('page.users-list-item.inputPassword')"
              :class="b('item')"
              :type="FormInputTypes.password"
              :rules="rules.repeatPassword"
              :error-message="errorMessages['repeatPassword']"
              @blur="validationTouch('repeatPassword')"
            />
            <formError
              v-show="!isPasswordsIdentical"
              :class="b('identic-error')"
              :text="$t('page.users-list-item.passwordsNotIdentical')"
            />
          </template>

          <template v-else>
            <formButton
              :color="FormButtonColors.blue"
              :view="FormButtonViews.secondary"
              @click="isChangePasswordModalVisible = true"
            >
              {{ $t('page.users-list-item.changePassword') }}
            </formButton>
          </template>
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

  <userChangePasswordModal
    v-if="isChangePasswordModalVisible"
    v-model:visible="isChangePasswordModalVisible"
  />
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStyle } from '@/utils/style';
import { catalogTemplatePageItem } from '@/components/templates/template-page-item';
import { translate } from '@/utils/i18n';
import { CREATE_MODE } from '@/router/model';
import { initVuelidate } from '@/utils/validations';
import { useIsEditedForm } from '@/composables/is-edited-form';
import { useLocaleOptions } from '@/composables/sync-data-options/useLocaleOptions';
import { formInput } from '@/components/form/input';
import { formDatepicker } from '@/components/form/datepicker';
import { formSelect } from '@/components/form/select';
import { formSwitcher } from '@/components/form/switcher';
import { FormInputTypes } from '@/components/form/input/model';
import { composableParams } from '@/pages/administration/model';
import api from '@/api';
import { useStatusToastStore } from '@/features/base/status-toast';
import { LocaleDto, RoleDto } from '@/api/generated/auth';
import { FormSelectOption } from '@/components/form/select/model.ts';
import { FormButtonColors, FormButtonViews } from '@/components/form/button/model.ts';
import { formButton } from '@/components/form/button';
import { cancelFormModal } from '@/pages/shared/cancel-form-modal';
import { userChangePasswordModal } from '@/pages/administration/users-list/item/change-password-modal';
import { formError } from '@/components/form/error';

const route = useRoute();
const router = useRouter();
const rules = {
  firstName: ['required'],
  login: ['required'],
  email: ['required', 'email'],
  phone: ['required', 'phone'],
  password: ['required'],
  repeatPassword: ['required'],
  locales: ['required'],
  roles: ['required'],
};

const form = ref({
  id: undefined,
  lastName: '',
  firstName: '',
  middleName: '',
  login: '',
  email: '',
  phone: '',
  birthday: '',
  roles: 0,
  locales: [],
  password: '',
  repeatPassword: '',
  active: true,
});

const isLoading = ref(false);
const isCancelModalVisible = ref(false);
const isChangePasswordModalVisible = ref(false);
const isLoadingRole = ref(false);
const roleOptions = ref<Array<FormSelectOption>>([]);

const toastStore = useStatusToastStore();
const { isValidForm, errorMessages, validationTouch, touchForm } = initVuelidate(route.params.id !== CREATE_MODE ? { ...rules, password: [], repeatPassword: [] } : rules, form);
const { setEditedData, isEdited } = useIsEditedForm();
const { isLoadingLocale, fetchLocaleOptions, localeOptions } = useLocaleOptions();

const isEdit = computed(() => {
  return route.params.id !== CREATE_MODE;
});

const cancelFormModalText = computed(() => {
  let title = translate('page.users-list-item.cancelAddUser');
  let subtitle = translate('page.users-list-item.sureCancelAddUser');

  if (isEdited.value && isEdit.value) {
    title = translate('page.users-list-item.quitWithoutSave');
    subtitle = translate('page.users-list-item.quitWarning');
  }

  return {
    title,
    subtitle,
  };
});

onMounted(async () => {
  const { id } = route.params;
  if (id !== CREATE_MODE) {
    await loadUser();
  }

  await getRolesList();
  fetchLocaleOptions(composableParams);
  setEditedData(form.value);
});

const isPasswordsIdentical = computed(() => {
  return form.value.password === form.value.repeatPassword;
});

function formatPhoneNumber(phoneNumber: string) {
  return phoneNumber.replace(/[^+\d]/g, '');
}

async function loadUser() {
  try {
    isLoading.value = true;

    const { data } = await api.auth.user.getById(Number(route.params.id));
    const {
      id,
      lastName = '',
      firstName = '',
      middleName = '',
      login = '',
      email = '',
      phone = '',
      birthday = '',
      active = true,
      roles = [],
      locales = [],
    } = data;

    Object.assign(form.value, {
      id,
      lastName,
      firstName,
      middleName,
      login,
      email,
      phone,
      birthday,
      active,
      roles: String(roles[0].id),
      locales,
      password: '',
      repeatPassword: '',
    });
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoading.value = false;
  }
}

async function getRolesList() {
  try {
    isLoadingRole.value = true;

    const { data } = await api.auth.role.findAll();

    roleOptions.value = data.map((role: RoleDto) => {
      return {
        label: role.comment as string,
        value: String(role.id),
      };
    });
  } catch (error) {
    // eslint-disable-next-line
    console.log(error);
  } finally {
    isLoadingRole.value = false;
  }
}

async function onSave() {
  if (!touchForm()) {
    return;
  }

  let successToastText = translate('page.users-list-item.userCreated');
  let errorToastText = translate('page.users-list-item.userErrorCreated');

  isLoading.value = true;

  try {
    const { id } = route.params;

    const userData = {
      login: form.value.login,
      firstName: form.value.firstName,
      lastName: form.value.lastName,
      middleName: form.value.middleName,
      email: form.value.email,
      phone: formatPhoneNumber(form.value.phone),
      birthday: form.value.birthday,
      active: form.value.active,
      locales: form.value.locales as unknown as Set<LocaleDto>,
      roleIds: [form.value.roles as number] as unknown as Set<number>,
    };

    if (id !== CREATE_MODE) {
      successToastText = translate('page.users-list-item.userUpdated');
      errorToastText = translate('page.users-list-item.userErrorUpdated');

      await api.auth.user.update(Number(id), userData);
    } else {
      await api.auth.user.create({ ...userData, password: form.value.password });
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

const { b } = useStyle('user-list-item');
</script>

<style scoped lang="scss">
$block: user-list-item;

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
}
</style>
