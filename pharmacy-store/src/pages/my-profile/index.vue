<template>
  <UserLayout
    :page-title="
      $t(isDefaultTheme ? 'profile.personalData' : 'profile.myProfile')
    "
  >
    <template #default>
      <div :class="b(true)">
        <h1 :class="b('title')">
          {{
            $t(isDefaultTheme ? 'profile.personalData' : 'profile.myProfile')
          }}
        </h1>

        <form id="profile-form" @submit.prevent>
          <div :class="b('fio-container')">
            <div v-if="isDefaultTheme" :class="b('label-name')">
              <span>
                {{ $t('profile.lastName') }}
              </span>
              <FormInput
                v-model:value="userFormData.lastName"
                :class="b('input')"
                :show-icon-clear="false"
                :is-valid="userFormData.lastName.length > 0"
              />
            </div>

            <div :class="b('label-name')">
              <span>
                {{ $t('profile.name') }}
                <span :class="b('required-sign')">*</span>
              </span>
              <FormInput
                v-model:value="userFormData.firstName"
                :class="b('input')"
                :show-icon-clear="false"
                :is-valid="isValidName"
                :error-message="nameErrorMessage"
              />
            </div>

            <div :class="b('label')">
              <span>
                {{ $t('profile.middleName') }}
              </span>
              <FormInput
                v-model:value="userFormData.middleName"
                :class="b('input')"
                :show-icon-clear="false"
                :is-valid="userFormData.middleName.length > 0"
              />
            </div>
          </div>

          <div :class="b('label')">
            <span>
              {{ $t('profile.birthDate') }}
              <span :class="b('required-sign')">*</span>
            </span>
            <div :class="b('selects-container')">
              <UiDateSelectsPicker
                :key="userFormData?.birthDate"
                v-model:value="userFormData.birthDate"
                :disabled="!userFormData.canChangeBirthDate"
              />
            </div>
          </div>

          <div :class="b('label')">
            <span>
              {{ $t('profile.gender') }}
              <span :class="b('required-sign')">*</span>
            </span>
            <div :class="b('selects-container')">
              <UiRadioButtons
                v-model:value="userFormData.gender"
                :options="[
                  { value: 'MALE', label: $t('profile.male') },
                  { value: 'FEMALE', label: $t('profile.female') },
                ]"
                name="gender-options"
              />
            </div>
          </div>

          <div :class="b('label')">
            <span>
              {{ $t('profile.email') }}
            </span>
            <FormInput
              v-model:value="userFormData.email"
              :class="b('input')"
              :show-icon-clear="false"
              :is-valid="isValidEmail"
              :error-message="emailErrorMessage"
            />
          </div>

          <div :class="b('label')">
            <span>
              {{ $t('profile.mobile') }}
              <span :class="b('required-sign')">*</span>
            </span>
            <div :class="b('phone-container')">
              <FormInput
                v-model:value="userFormData.phone"
                :class="b('input-phone')"
                :show-icon-clear="false"
                disabled
              />
              <p :class="b('phone-description')">
                {{ $t('profile.phoneIsKey') }}
              </p>
            </div>
          </div>

          <div :class="b('label')">
            <FormCheckbox
              v-model:value="userFormData.receiveNewsAndPromotions"
              :label="$t('profile.confirmNewsAndInfo')"
            />
          </div>

          <div :class="b('agreement')">
            <FormCheckbox v-model:value="userFormData.programRules" />
            <span :class="b('agreement-text')">
              {{ $t('profile.iAgreeWith') }}
              <NuxtLink
                :class="b('link')"
                :to="routerPath.termsAndConditions()"
                target="_blank"
              >
                {{ $t('profile.programRules') }}
              </NuxtLink>
            </span>
          </div>

          <div v-if="formError" :class="b('form-error')">
            {{ formError }}
          </div>

          <div :class="b('buttons-container')">
            <FormButton
              :class="b('save-button')"
              :size="ButtonSize.LARGE"
              @click="savePersonalInfo"
            >
              {{ $t('profile.saveChanges') }}
            </FormButton>

            <FormButton
              :class="b('delete-button')"
              :style-type="ButtonStyle.SECONDARY"
              :size="ButtonSize.LARGE"
              @click="deleteModalShown = true"
            >
              {{ $t('profile.deleteAccount') }}
            </FormButton>
          </div>
        </form>
      </div>

      <ProfileDeleteModal
        v-model:show="deleteModalShown"
        @delete-account="deletePersonalInfo"
      />
    </template>

    <!--    <template v-if="isDefaultTheme" #rightBlock>-->
    <!--      <ProfileCardSide />-->
    <!--    </template>-->
  </UserLayout>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRuntimeConfig, navigateTo, useRequestURL } from 'nuxt/app';
import { AxiosError } from 'axios';
import { useI18n } from 'vue-i18n';
import { UiDateSelectsPicker } from '@/shared/ui/form/date-selects-picker';
import { UiRadioButtons } from '@/shared/ui/form/radio-buttons';
import { UserLayout } from '@/features/user/layout';
import { useStyle } from '@/shared/lib/style';
import { FormInput } from '@/shared/ui/form/input';
import { FormCheckbox } from '@/shared/ui/form/checkbox';
import { routerPath } from '@/router';
import { ButtonSize, ButtonStyle, FormButton } from '@/shared/ui/form/button';
import { useUserStore, userApi } from '@/entities/user';
import { ICommunicationMethods } from '@/entities/user/model';
import { ProfileDeleteModal } from '@/pages/my-profile/components/delete-modal';
import { seoConfig } from '@/shared/config';
import { useMindbox } from '@/shared/services/mindbox.ts';
// import { ProfileCardSide } from '@/pages/my-profile/components/card-side';

const {
  public: { isDefaultTheme, isGzTheme },
} = useRuntimeConfig();
const userStore = useUserStore();
const { t } = useI18n();
const mindbox = useMindbox();
const pageUrl = useRequestURL();
const userFormData = reactive({
  firstName: '',
  middleName: '',
  lastName: '',
  birthDate: '',
  gender: '',
  phone: '',
  email: '',
  comfortCommunicateMail: false,
  comfortCommunicateSms: false,
  receiveNewsAndPromotions: false,
  programRules: false,
  canChangeBirthDate: true,
});
const deleteModalShown = ref(false);
const formError = ref('');

onMounted(async () => {
  await userStore.waitInitializeUserData();
  await getUserAgreements();

  userFormData.firstName = userStore.data?.firstName || '';
  userFormData.middleName = userStore.data?.middleName || '';
  userFormData.lastName = userStore.data?.lastName || '';
  userFormData.birthDate = userStore.data?.birthDate || '';
  userFormData.gender = userStore.data?.gender || '';
  userFormData.phone = userStore.data?.phone || '';
  userFormData.email = userStore.data?.email || '';
  userFormData.canChangeBirthDate = Boolean(userStore.data?.canChangeBirthDate);
});

const isValidName = computed(() => {
  if (!userFormData.firstName) {
    return false;
  }

  return Boolean(userFormData.firstName.length > 0);
});

const nameErrorMessage = computed(() => {
  if (!isValidName.value) {
    return t('profile.fieldMustBeFilled');
  }
  return '';
});

const emailErrorMessage = computed(() => {
  if (!isValidEmail.value) {
    return t('profile.emailMustBeValid');
  }
  return '';
});

const isValidEmail = computed(() => {
  if (!userFormData.email || userFormData.email.length < 1) return true;

  return Boolean(
    userFormData.email.match(
      /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/,
    ),
  );
});

async function getUserAgreements() {
  try {
    const data = userStore.agremeents;

    if (data) {
      userFormData.receiveNewsAndPromotions =
        data.receiveNewsAndPromotions || false;
      userFormData.programRules = data.programRules || false;
      userFormData.comfortCommunicateMail =
        data.preferredMethodCommunications.includes(
          ICommunicationMethods.EMAIL,
        );
      userFormData.comfortCommunicateSms =
        data.preferredMethodCommunications.includes(ICommunicationMethods.SMS);
    }
  } catch (e) {
    if ((e as AxiosError).code === 'BAD_REQUEST_ERROR_CODE') {
      await userApi.saveUserAgreements({
        programRules: false,
        preferredMethodCommunications: [
          ICommunicationMethods.EMAIL,
          ICommunicationMethods.SMS,
        ],
        receiveNewsAndPromotions: false,
      });
    }
  }
}

const deletePersonalInfo = async () => {
  await mindbox.unsubscribeAllChannels();
  await userApi.deleteUser();
  deleteModalShown.value = false;
  userStore.clearUser();
  navigateTo(routerPath.index());
};

const savePersonalInfo = () => {
  formError.value = '';

  if (!isValidEmail.value || !userFormData.firstName || !isValidName.value) {
    formError.value = 'Не все необходимые поля заполнены верно';
    return;
  }

  userApi.saveUser({
    firstName: userFormData.firstName,
    middleName: userFormData.middleName,
    lastName: userFormData.lastName,
    birthDate: userFormData.birthDate,
    email: userFormData.email,
    gender: userFormData.gender,
    phone: userFormData.phone,
  });

  const methodsCommunication = [];
  if (userFormData.comfortCommunicateSms) {
    methodsCommunication.push(ICommunicationMethods.SMS);
  }

  if (userFormData.comfortCommunicateMail) {
    methodsCommunication.push(ICommunicationMethods.EMAIL);
  }

  userApi.updateUserAgreements({
    ...userStore.agremeents,
    programRules: userFormData.programRules,
    preferredMethodCommunications: methodsCommunication,
    receiveNewsAndPromotions: userFormData.receiveNewsAndPromotions,
  });

  mindbox.editCustomer(userFormData);
  userStore.initialize();
};

const { b } = useStyle('my-profile');

useSeoMeta(seoConfig.lk(pageUrl));
</script>

<style scoped lang="scss">
$block: my-profile;

.#{$block} {
  padding: 20px 24px;

  &__required-sign {
    color: color(lava);
  }

  &__agreement {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  &__agreement-text {
    position: relative;
    top: 2px;
  }

  &__link {
    text-decoration: none;
    color: color(primary);

    @include hover {
      color: color(secondary);
    }
  }

  &__buttons-container {
    display: flex;
    flex-direction: column;
    gap: 25px;
    align-items: center;
    justify-content: space-between;

    @include tablet {
      flex-direction: row;
    }
  }

  &__form-error {
    color: red;
    margin-bottom: 20px;
  }

  :deep(.ui-checkbox__text),
  :deep(.ui-radio-buttons__input-title) {
    @include fontCapture;
    line-height: 19px;

    @include tablet {
      @include fontRegular;
      line-height: 24px;
    }
  }

  &__phone-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 13px;

    @include tablet {
      flex-direction: row;
    }
  }

  &__phone-description {
    @include fontReg13;
    line-height: 16px;

    @include tablet {
      @include fontRegular15;
      line-height: 16px;
    }
  }

  :deep(input) {
    @include fontRegular;
    line-height: 40px;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      @include fontH4;
      line-height: normal;
      margin-bottom: 26px;

      @include tablet {
        @include fontMedH3;
        line-height: normal;
      }
    }

    &__label,
    &__label-name {
      @include fontCapture;
      line-height: 19px;
      color: color(grey-nobel);
      display: flex;
      flex-direction: column;
      gap: 5px;
      margin-bottom: 25px;

      @include tablet {
        @include fontRegular;
        line-height: 24px;
      }
    }

    &__agreement {
      margin-bottom: 25px;
    }

    &__save-button,
    &__delete-button {
      @include fontMedRegular;
      line-height: normal;
      width: 100%;
      padding: 6px 12px;

      @include tablet {
        width: 48%;
        padding: 12px 24px;
      }
    }

    &__delete-button {
      color: color(lava);

      @include hover {
        opacity: 0.8;
      }
    }
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include fontH4;
      line-height: normal;
      margin-bottom: 25px;

      @include tablet {
        @include fontMedH3;
        line-height: normal;
      }
    }

    &__fio-container {
      display: flex;
      width: 100%;
      flex-direction: row;
      flex-wrap: wrap;
      gap: 12px;

      @include small-desktop {
        flex-wrap: nowrap;
      }
    }

    &__input {
      :deep(.ui-input__inner) {
        width: 100%;
        border-radius: 7px;
        border: 1px solid color(grey-dark-silver);

        @include tablet {
          width: 216px;
        }
      }
    }

    &__label {
      @include fontCapture;
      line-height: 19px;
      color: color(grey-nobel);
      margin-bottom: 25px;
      display: flex;
      flex-direction: column;
      gap: 5px;
      width: 100%;

      @include tablet {
        @include fontRegular;
        line-height: 24px;
        width: fit-content;
      }
    }

    &__label-name {
      @include fontCapture;
      line-height: 19px;
      color: color(grey-nobel);
      display: flex;
      flex-direction: column;
      gap: 5px;
      width: 100%;

      @include tablet {
        @include fontRegular;
        line-height: 24px;
        width: fit-content;
      }
    }

    &__input-phone {
      width: 100%;

      @include tablet {
        width: 216px;
      }
    }

    &__agreement {
      margin-bottom: 32px;
    }

    &__save-button,
    &__delete-button {
      @include fontBoldCapture;
      line-height: 34px;
      width: 100%;
      padding: 6px 12px;

      @include tablet {
        @include fontBold15;
        line-height: 40px;
        width: 48%;
        padding: 12px 24px;
      }
    }

    &__delete-button {
      color: color(lava);

      @include hover {
        opacity: 0.8;
      }
    }

    &__agreement-text {
      @include fontCapture;
      line-height: 19px;

      @include tablet {
        @include fontRegular;
        line-height: 24px;
      }
    }
  }

  :deep(.ui-checkbox) {
    display: flex;
    align-items: flex-start;
  }
}
</style>
