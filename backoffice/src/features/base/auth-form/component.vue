<template>
  <div :class="b()">
    <div :class="b('title')">
      {{ $t('feature.auth-form.title') }}
    </div>

    <form @submit.prevent>
      <formInput
        :class="b('m-top', {
          24: true,
        })"
        :placeholder="$t('feature.auth-form.login')"
        icon="user-circle"
        name="login"
        v-model:value="form.login"
        :rules="rules.login"
        :error-message="errorMessages['login']"
        :off-form-element="true"
        data-selenium-id="login"
        @keyup.enter.stop="onClickSubmit"
        @blur="validationTouch('login')"
      />

      <formInput
        :class="b('m-top', {
          24: true,
        })"
        :placeholder="$t('feature.auth-form.password')"
        icon="lock-closed"
        name="password"
        :type="FormInputTypes.password"
        :rules="rules.password"
        data-selenium-id="password"
        v-model:value="form.password"
        :off-form-element="true"
        :error-message="errorMessages['password'] || errorText"
        @blur="validationTouch('password')"
        @keyup.enter.stop="onClickSubmit"
      />
    </form>

    <div :class="b('notification')" v-if="isFormSubmited && !isSmsSended">
      {{ $t('feature.auth-form.confirmAuth')}}
    </div>

    <formInputCode
      v-if="isSmsSended"
      :class="b('m-top', {
        32: true,
      })"
      data-selenium-id="auth-sms-code"
      v-model:value="otpCode"
      @update:value="onInputOptCode"
    />

    <formButton
      :class="b('m-top', {
        24: true,
      })"
      block
      data-selenium-id="auth-button"
      :disabled="!isValidForm || (isSmsSended && !isOptCodeFilled)"
      :is-loading="isLoading"
      @click="onClickSubmit"
    >
      {{ $t('feature.auth-form.authButton')}}
    </formButton>

    <formButton
      v-if="isFormSubmited"
      :class="b('m-top', {
        20: true,
      })"
      block
      data-selenium-id="auth-by-sms"
      :view="FormButtonViews.secondary"
      @click="onClickSendSms"
    >
      {{ $t('feature.auth-form.authBySms')}}
    </formButton>

    <div v-if="!isFormSubmited" :class="b('center')">
      <div
        :class="b('restore')"
        data-selenium-id="restore-link"
        @click="onClickRecovery"
      >
        {{ $t('feature.auth-form.restorePassword')}}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useStyle } from '@/utils/style.ts';
import { formInput } from '@/components/form/input';
import { FormInputTypes } from '@/components/form/input/model.ts';
import { formButton } from '@/components/form/button';
import { formInputCode } from '@/components/form/input-code';
import { initVuelidate } from '@/utils/validations';
import { FormButtonViews } from '@/components/form/button/model';
import { RouterNames } from '@/router/model.ts';
import api from '@/api';
import { translate } from '@/utils/i18n.ts';
import { useUserStore } from '@/store/user.ts';

const { b } = useStyle('feature-auth-form');

const router = useRouter();
const route = useRoute();
const userStore = useUserStore();

const isLoading = ref(false);
const isFormSubmited = ref(false);
const isSmsSended = ref(false);
const isOptCodeFilled = ref(false);
const errorText = ref('');

const otpCode = ref('');

const form = reactive({
  login: '',
  password: '',
});

const rules = {
  login: ['required'],
  password: ['required'],
};

const { isValidForm, errorMessages, validationTouch } = initVuelidate(rules, form);

async function onClickSubmit() {
  if (!isValidForm.value) {
    return;
  }

  isLoading.value = true;
  errorText.value = '';

  try {
    const { data: { token, user } } = await api.auth.auth.signIn(form, { skipErrors: true, skipAccessToken: true });

    if (token && user) {
      userStore.setAccessToken(token.access?.token as string);
      userStore.setRefreshToken(token.refresh?.token as string);
      userStore.setUser(user);

      if (route.query?.from) {
        router.push(route.query?.from as string);
      } else {
        router.push({ name: RouterNames.home });
      }
    }
  } catch (e) {
    errorText.value = translate('feature.auth-form.errorText');

    // eslint-disable-next-line
    console.error(e);
  } finally {
    isLoading.value = false;
  }

  // перекидываем на шаг подтверждения кода из смс
  // setTimeout(() => {
  //   isFormSubmited.value = true;
  // }, 3000);
}

function onClickSendSms() {
  isSmsSended.value = true;
  isLoading.value = false;
}

function onInputOptCode(value: string) {
  isOptCodeFilled.value = value.length === 6;
}

function onClickRecovery() {
  router.push({ name: RouterNames.recovery });
}
</script>

<style scoped lang="scss">
.feature-auth-form {
  display: block;

  &__title {
    @include font18;
  }

  &__m-top {
    &--24{
      margin-top: 24px;
    }

    &--20{
      margin-top: 20px;
    }

    &--32{
      margin-top: 32px;
    }
  }

  &__center {
    text-align: center;
    margin-top: 20px;
  }

  &__restore {
    @include font14;

    display: inline-block;
    color: color(secondary-gray-4);
    text-decoration: underline;

    @include hover {
      cursor: pointer;
      color: color(primary-blue);
    }
  }

  &__notification {
    @include fontSemi16;
    color: color('primary-blue');
    text-align: center;
    margin-top: 40px;
  }
}
</style>
