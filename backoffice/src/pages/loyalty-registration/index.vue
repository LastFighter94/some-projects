<template>
  <div :class="b()">
    <div :class="b('inner')">
      <div v-if="!successMessage" :class="b('form')">
        <div>
          <div :class="b('label-name')">Локаль</div>

          <b>
            {{ locale }}.ru
          </b>
        </div>
        <div>
          <formInput
            v-model:value="form.name"
            label="Имя"
            placeholder="Имя"
            :rules="['required']"
            :show-icon-clear="false"
          />
        </div>

        <div>
          <div :class="b('selects-container')">
            <formSelect
              v-model:value="form.gender"
              label="Пол"
              :options="[
                { value: 'MALE', label: 'Мужской' },
                { value: 'FEMALE', label: 'Женский' },
              ]"
              :rules="['required']"
              name="gender-options"
            />
          </div>
        </div>

        <div>
          <formDatepicker
            :key="form?.birthDate"
            label="Дата рождения"
            :rules="['required']"
            v-model:value="form.birthDate"
          />
        </div>

        <div>
          <formInput
            id="phone-number"
            label="Телефон"
            placeholder="+7 (___) __-__-__"
            v-model:value="form.phone"
            :is-flat-bottom="false"
            :show-icon-clear="false"
            :rules="['required']"
            mask="phone"
          />
        </div>

        <div>
          <div :class="b('label-name')">
            E-mail
          </div>
          <formInput
            v-model:value="form.email"
            :class="b('input')"
            :show-icon-clear="false"
          />
        </div>

        <div>
          <formCheckbox v-model:value="form.agree" label="Согласен с правилами программы" />
        </div>

        <div>
          <formCheckbox v-model:value="form.sms" label="Согласие на SMS рассылку" />
        </div>

        <div v-if="isCodeSended">
          <div :class="b('label-name')">Код из смс</div>

          <formInput
            id="code-input"
            v-model:value="form.code"
            :class="b('input')"
            :is-flat-bottom="false"
            placeholder="Введите код"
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

        <formButton
          v-if="!isCodeSended"
          block
          :disabled="!isValidForm"
          @click="onClickSend"
        >
          Выдать бонусную карту
        </formButton>
      </div>

      <div :class="b('success')">
        {{ successMessage }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { formInput } from '@/components/form/input';
import { formButton } from '@/components/form/button';
import { formSelect } from '@/components/form/select';
import { useStyle } from '@/utils/style.ts';
import { formDatepicker } from '@/components/form/datepicker';
import axiosInstance from '@/api/api-settings.ts';
import { formatDate } from '@/helpers/date.ts';
import { formCheckbox } from '@/components/form/checkbox';

const { b } = useStyle('user-auth-page');

const initialForm = () => ({
  name: '',
  phone: '',
  gender: '',
  birthDate: '',
  email: '',
  code: '',
  agree: true,
  sms: true,
});

const route = useRoute();

const form = reactive(initialForm());
const isCodeSended = ref(false);
const isErrorCodeSended = ref(false);
const isVerifyCode = ref(false);
const codeErrorMessage = ref('');
const successMessage = ref('');
const seconds = ref(60);
const secondsInterval = ref(undefined);

const isValidForm = computed(() => {
  const phone = formattedPhone.value.length === 12;
  const name = form.name.length >= 3;
  const gender = form.gender.length >= 3;
  const birthDate = form.birthDate && (form.birthDate as unknown as Date).getTime();
  const email = form.email ? form.email.match(
    /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/,
  ) : true;

  return Boolean(phone && name && birthDate && gender && email && form.agree);
});

const formattedPhone = computed(() => {
  return form.phone.replace(/\)| |\(| |-/g, '');
});

const secondsText = computed(() => {
  return `${seconds.value} секунд`;
});

const locale = computed(() => {
  return route.query.locale || '366';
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

    const res = await axiosInstance.post('/admin/v1/user/auth/phone/sms', {
      phone: formattedPhone.value,
    }, {
      skipAccessToken: true,
      headers: {
        'Flex-Locale': `country=RU;bs=${locale.value}.ru`,
      },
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
    isErrorCodeSended.value = true;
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

    await axiosInstance.post('/admin/v1/user/auth/phone/verifyNoAuth', {
      phone: formattedPhone.value,
      code: form.code,
      gender: form.gender,
      email: form.email || undefined,
      firstName: form.name,
      birthDate: formatDate(form.birthDate, 'YYYY-MM-DD'),
    }, {
      skipAccessToken: true,
      headers: {
        'Flex-Locale': `country=RU;bs=${locale.value}.ru`,
      },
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
  background-color: white;
  border-radius: 20px;
  padding: 40px;

  &__label-name {
    color: color(secondary-gray-4);
  }

  &__inner {
    max-width: 350px;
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
