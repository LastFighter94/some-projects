<template>
  <div :class="b()">
    <NuxtLink :to="routerName.PROFILE_MAIN_PAGE" :class="b('title')">
      <SvgIcon
        :class="b('arrow-icon')"
        name="arrowLeft"
        width="24"
        height="24"
      />
      Личные данные
    </NuxtLink>

    <div :class="b('name-surname')">
      <UiInput
        :class="b('surname')"
        :model-value="form.surname"
        input-type="text"
        label="Фамилия*"
        placeholder="Введите фамилию"
      />
      <UiInput
        :class="b('name')"
        :model-value="form.name"
        input-type="text"
        label="Имя*"
        placeholder="Введите имя"
      />
    </div>
    <UiInput
      :class="b('patronymic')"
      class="with-max-width"
      :model-value="form.patronymic"
      input-type="text"
      label="Отчество*"
      placeholder="Введите отчество"
    />

    <div :class="b('gender')">
      <p :class="b('gender-title')">Пол*</p>
      <div :class="b('gender-types')">
        <FormRadio
          v-model:value="form.value"
          :class="b('female')"
          label="Женский"
          :model-value="Gender.FEMALE"
        />
        <FormRadio
          v-model:value="form.value"
          :class="b('male')"
          label="Мужской"
          :model-value="Gender.MALE"
        />
      </div>
    </div>

    <UiInput
      :class="b('email')"
      class="with-max-width"
      :model-value="form.email"
      input-type="email"
      label="Email*"
      placeholder="Введите email"
    />

    <div :class="b('phone-number-wrapper')">
      <UiInput
        :class="b('phone-number')"
        class="with-max-width"
        :model-value="form.phoneNumber"
        input-type="text"
        label="Номер телефона*"
        placeholder="Введите номер"
      />

      <div v-if="isClickedSave" :class="b('edit')">
        <component :is="SvgIcons.edit" :class="b('edit-icon')" />
        <p v-if="!isEdit" :class="b('edit-text')" @click="onEditPhoneNumber">
          Изменить
        </p>
        <p
          v-if="isEdit"
          :class="b('confirm-text')"
          @click="isConfirmPhoneNumberModal = true"
        >
          Подтвердить номер
        </p>
      </div>
    </div>

    <div :class="b('password-wrapper')">
      <UiInput
        :class="b('password')"
        class="with-max-width"
        :model-value="form.password"
        input-type="password"
        label="Пароль*"
        placeholder="Введите пароль"
      />

      <div
        v-if="isClickedSave"
        :class="b('edit')"
        @click="isEditPasswordModalOpened = true"
      >
        <component :is="SvgIcons.edit" :class="b('edit-icon')" />
        <p :class="b('edit-text')">Изменить</p>
      </div>
    </div>

    <UiButton
      :class="b('button')"
      :size="BtnSizes.VerySlim"
      name="Сохранить изменения"
      @click="isClickedSave = true"
    />
    <p :class="b('accept-text')">
      Нажимая кнопку, я
      <span :class="b('accept-text-color')">
        соглашаюсь с политикой конфиденциальности
      </span>
    </p>

    <!--    Сейчас есть галочки (ранее были)-->
    <!--    - Подписаться на скидки-->
    <!--    - Получать уведомления о подписке на Список ожидания-->
  </div>

  <ModalDialog
    v-model:show="isEditPasswordModalOpened"
    :view="ModalDialogViews.TERTIARY"
    max-width="500px"
  >
    <template #content>
      <EditPasswordModal @password-recovery="isFinishEditingModal = true" />
    </template>
  </ModalDialog>

  <ModalDialog
    v-model:show="isEditPhoneNumberModalOpened"
    :view="ModalDialogViews.TERTIARY"
    max-width="500px"
  >
    <template #content>
      <EditPhoneNumberModal
        @get-code="
          () => {
            isEditPhoneNumberModalOpened = false;
            getCodeModalOpened = true;
          }
        "
      />
    </template>
  </ModalDialog>

  <ModalDialog
    v-model:show="getCodeModalOpened"
    :view="ModalDialogViews.TERTIARY"
    max-width="500px"
  >
    <template #content>
      <GetCodeModal
        :active="getCodeModalOpened"
        @change-number="
          () => {
            getCodeModalOpened = false;
            isEditPhoneNumberModalOpened = true;
          }
        "
        @edit-phone-number="
          () => {
            getCodeModalOpened = false;
            isEditPhoneNumberModalOpened = true;
          }
        "
      />
    </template>
  </ModalDialog>

  <ModalDialog
    v-model:show="isConfirmPhoneNumberModal"
    :view="ModalDialogViews.TERTIARY"
    max-width="500px"
  >
    <template #content>
      <ConfirmPhoneNumberModal
        @get-code-phone-number="
          () => {
            isConfirmPhoneNumberModal = false;
            getCodeModalOpened = true;
          }
        "
      />
    </template>
  </ModalDialog>

  <ModalDialog
    v-model:show="isFinishEditingModal"
    :view="ModalDialogViews.TERTIARY"
    max-width="460px"
  >
    <template #content>
      <ModalFinishedAlert
        title="Восстановление пароля"
        text="Мы отправили код на почту"
        :image-url="FinishEditingBottleImage"
        email="v.designer@antro.cx"
        other-email="Указать другую почту"
        variant="primary"
      />
    </template>
  </ModalDialog>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue';
import { UiInput } from '~/shared/ui/ui-input/input';
import { FormRadio } from '~/shared/ui/ui-form/radio';
import { SvgIcons } from '~/shared/ui/svg/model';
import { SvgIcon } from '~/shared/ui/svg';
import { UiButton } from '~/shared/ui/ui-button/button';
import { BtnSizes } from '~/shared/ui/ui-button/button/model';
import { Gender } from '~/pages/profile/personal-data/model';
import { routerName } from '~/router/model.ts';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { EditPhoneNumberModal } from '~/pages/profile/personal-data/components/edit-phone-number-modal/insex';
import { EditPasswordModal } from '~/pages/profile/personal-data/components/edit-password-modal';
import { ModalFinishedAlert } from '~/features/modal-finished-alert';
import { GetCodeModal } from '~/pages/profile/personal-data/components/get-code-modal';
import { ConfirmPhoneNumberModal } from '~/pages/profile/personal-data/components/confirm-phone-nnumber-modal';
import FinishEditingBottleImage from '~/assets/images/finish-editing-bottle.png';
import { useStyle } from '~/shared/lib/style';

const form = reactive({
  surname: '',
  name: '',
  patronymic: '',
  email: '',
  phoneNumber: '',
  password: '',
  value: '',
});

const isEditPasswordModalOpened = ref(false);
const isEditPhoneNumberModalOpened = ref(false);
const getCodeModalOpened = ref(false);
const isConfirmPhoneNumberModal = ref(false);
const isFinishEditingModal = ref(false);
const isClickedSave = ref(false);
const isEdit = ref(false);

function onEditPhoneNumber() {
  isEditPhoneNumberModalOpened.value = true;
  isEdit.value = true;
}

const { b } = useStyle('personal-data');
</script>

<style scoped lang="scss">
$block: 'personal-data';

.#{$block} {
  @include small-desktop {
    margin-bottom: 80px;
  }

  &__arrow-icon {
    @include small-desktop {
      display: none;
    }
  }

  &__title {
    display: flex;
    align-items: center;
    gap: 6px;
    color: color(dark-violet);
    font-size: 28px;
    font-weight: 700;
    line-height: 120%;
    text-decoration: none;

    @include small-desktop {
      font-size: 40px;
      line-height: 130%;
    }
  }

  &__name-surname {
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin-top: 24px;

    @include small-desktop {
      flex-direction: row;
      margin-top: 28px;
      gap: 12px;
    }
  }

  &__name,
  &__surname {
    @include small-desktop {
      min-width: 324px;
    }
  }

  &__patronymic {
    margin-top: 14px;

    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__gender {
    margin-top: 20px;

    @include small-desktop {
      margin-top: 24px;
    }

    &-title {
      color: color(dark-grey);
      font-size: 14px;
      font-weight: 500;
      line-height: 130%;
      padding: 0 8px;
    }

    &-types {
      display: flex;
      gap: 16px;
      margin-top: 8px;

      @include small-desktop {
        gap: 24px;
      }
    }
  }

  &__email {
    margin-top: 20px;

    @include small-desktop {
      margin-top: 24px;
    }
  }

  &__phone-number,
  &__password {
    margin-top: 14px;
    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__password-wrapper,
  &__phone-number-wrapper {
    @include small-desktop {
      display: flex;
      align-items: flex-end;
      gap: 20px;
    }
  }

  &__edit {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 15px;
    margin-top: 9px;
    cursor: pointer;

    @include small-desktop {
      margin-top: 0;
    }

    &-text,
    .#{$block}__confirm-text {
      color: color(amethyst-purple);
      font-size: 14px;
      font-weight: 600;
      line-height: 130%;

      @include small-desktop {
        font-size: 16px;
        line-height: 140%;
      }
    }

    &-icon {
      width: 20px;
      height: 20px;

      @include small-desktop {
        width: 24px;
        height: 24px;
      }
    }
  }

  &__button {
    margin-top: 24px;
    font-size: 14px !important;
    width: 100%;
    height: 46px;

    @include small-desktop {
      max-width: 211px;
      height: 44px;
      margin-top: 32px;
      white-space: nowrap;
    }
  }

  &__accept-text {
    margin-top: 12px;
    color: color(dark-secondary-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    &-color {
      color: color(amethyst-purple);
      font-weight: 600;
      line-height: 130%;
    }
  }
}

.with-max-width {
  @include small-desktop {
    max-width: 324px;
  }
}
</style>
