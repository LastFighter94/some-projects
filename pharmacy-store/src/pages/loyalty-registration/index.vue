<template>
  <div :class="b(true)">
    <div :class="b('title')">Регистрация в бонусной программе</div>

    <div v-if="!successMessage" :class="b('form')">
      <div>
        <div :class="b('label-name')">Имя</div>

        <FormInput
          v-model:value="form.name"
          placeholder="Имя"
          :show-icon-clear="false"
        />
      </div>

      <div v-if="false">
        <div :class="b('label-name')">
          {{ $t('profile.gender') }}
        </div>

        <div :class="b('selects-container')">
          <UiRadioButtons
            v-model:value="form.gender"
            :options="[
              { value: 'MALE', label: $t('profile.male') },
              { value: 'FEMALE', label: $t('profile.female') },
            ]"
            name="gender-options"
          />
        </div>
      </div>

      <div>
        <div :class="b('label-name')">
          {{ $t('profile.birthDate') }}
        </div>

        <UiDateSelectsPicker
          :key="form?.birthDate"
          v-model:value="form.birthDate"
        />
      </div>

      <div>
        <div :class="b('label-name')">Телефон</div>

        <FormInput
          id="phone-number"
          v-model:value="form.phone"
          :is-flat-bottom="false"
          placeholder="+7 (___)___-__-__"
          :show-icon-clear="false"
          :mask="FormInputMasks.phone"
        />
      </div>

      <div v-if="false">
        <div :class="b('label-name')">{{ $t('profile.email') }}</div>
        <FormInput
          v-model:value="form.email"
          :class="b('input')"
          :show-icon-clear="false"
        />
      </div>

      <div v-if="isCodeSended">
        <div :class="b('label-name')">Код из смс</div>

        <FormInput
          id="code-input"
          v-model:value="form.code"
          :class="b('input')"
          :is-flat-bottom="false"
          :placeholder="$t('authorizationModal.yourCode')"
          :disabled="isVerifyCode"
          :error-message="codeErrorMessage"
          mask="####"
          :show-icon-clear="false"
          @update:value="onChangeCode"
          @focus="onFocusCode"
        />
      </div>

      <div v-if="seconds > 0 && isCodeSended">
        Отправить код еще раз можно через {{ secondsText }}
      </div>
      <div
        v-else-if="seconds <= 0 && isCodeSended"
        :class="b('send-link')"
        @click="sendSms"
      >
        Отправить СМС повторно
      </div>

      <div v-if="isErrorCodeSended" :class="b('error-text')">
        Не удалось отправить смс код
      </div>

      <FormButton
        v-if="!isCodeSended"
        :size="ButtonSize.LARGE"
        block
        :disabled="!isValidForm"
        @click="onClickSend"
      >
        {{ $t('authorizationModal.code') }}
      </FormButton>
    </div>

    <div :class="b('success')">
      {{ successMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useStyle } from '@/shared/lib/style.ts';
import { FormInput, FormInputMasks } from '@/shared/ui/form/input';
import { ButtonSize, FormButton } from '@/shared/ui/form/button';
import { UiRadioButtons } from '@/shared/ui/form/radio-buttons';
import { UiDateSelectsPicker } from '@/shared/ui/form/date-selects-picker';
import { userApi } from '@/entities/user';

definePageMeta({
  layout: 'clean',
});

const { b } = useStyle('user-auth-page');

const initialForm = () => ({
  name: '',
  phone: '',
  gender: '',
  birthDate: '',
  email: '',
  code: '',
});

const form = reactive(initialForm());
const isCodeSended = ref(false);
const isErrorCodeSended = ref(false);
const isVerifyCode = ref(false);
const codeErrorMessage = ref('');
const successMessage = ref('');
const seconds = ref(60);
const secondsInterval = ref(undefined);

const isValidForm = computed(() => {
  const phone = form.phone.length === 18;
  const name = form.name.length >= 3;
  // const gender = form.gender.length >= 3;
  const birthDate = form.birthDate.length >= 3;
  // const email = form.email.match(
  //   /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/,
  // );

  return Boolean(phone && name && birthDate);
});

const formattedPhone = computed(() => {
  return form.phone.replace(/\)| |\(| |-/g, '');
});

const secondsText = computed(() => {
  return `${seconds.value} секунд`;
});

function resetForm() {
  Object.assign(form, initialForm());

  codeErrorMessage.value = '';
  isVerifyCode.value = false;
  isCodeSended.value = false;
  isErrorCodeSended.value = false;
  seconds.value = 60;
  clearInterval(secondsInterval.value);
}

function onClickSend() {
  sendSms();
}

function onFocusCode() {
  codeErrorMessage.value = '';
}

async function sendSms() {
  try {
    isCodeSended.value = true;
    isErrorCodeSended.value = false;

    const res = await userApi.sendSms({
      phone: formattedPhone.value,
    });

    if (res === null) {
      isCodeSended.value = false;
      isErrorCodeSended.value = true;
      return;
    }

    seconds.value = 60;
    clearInterval(secondsInterval.value);

    // @ts-ignore
    secondsInterval.value = setInterval(() => {
      seconds.value -= 1;

      if (seconds.value < 0) {
        clearInterval(secondsInterval.value);
      }
    }, 1000);
  } catch (error) {
    isCodeSended.value = false;
  }
}

async function onChangeCode() {
  codeErrorMessage.value = '';
  successMessage.value = '';

  try {
    if (form.code.length !== 4) {
      return;
    }

    isVerifyCode.value = true;

    const resp = await userApi.verifySms({
      phone: formattedPhone.value,
      code: form.code,
      firstName: form.name,
      birthDate: form.birthDate,
    });

    successMessage.value = 'Пользователь стал учасником бонусной программы';
    isVerifyCode.value = false;

    resetForm();

    setTimeout(() => {
      successMessage.value = '';
    }, 6000);
  } catch (error) {
    isVerifyCode.value = false;
    codeErrorMessage.value = 'Введен неверный код';
  }
}
</script>

<style scoped lang="scss">
$block: user-auth-page;

.#{$block} {
  cursor: default;
  width: 350px;
  margin: 40px auto;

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

  &__title {
    font-size: 24px;
    font-weight: 700;
    text-align: center;
  }

  &__form {
    display: grid;
    grid-row-gap: 16px;
  }

  &__success {
    color: green;
    font-size: 20px;
    margin-top: 30px;
    text-align: center;
  }

  &__send-link {
    color: color(primary);
    display: inline-block;

    @include hover {
      color: color(secondary);
    }
  }

  &__error-text {
    color: red;
  }
}
</style>
