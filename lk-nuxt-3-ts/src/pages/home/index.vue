<template>
  <div :class="b({ loading: isLoading })">
    <UiSpinLoader v-if="isLoading" />

    <div v-else :class="b('container')">
      <SvgIcon v-if="!isAuthCityCountryChoice" :name="'svgLogo'" />

      <template v-if="isAuthFirstStep">
        <span :class="b('title')">Авторизация</span>

        <span v-if="isAuthFirstStep" :class="b('description')">
          Выберете удобный способ для авторизации в личном кабинете
        </span>

        <UiButton
          :color="BtnColors.Primary"
          :name="'Через Телеграм'"
          :icon="'svgTg'"
        />

        <UiButton
          :color="BtnColors.Outline"
          :name="'Через СМС код'"
          :icon="'svgSms'"
          @click="startPhoneAuthLogic"
        />
      </template>

      <template v-if="isAuthPhoneNumber">
        <span :class="b('title')">Авторизация</span>

        <span :class="b('description')">
          Введите номер телефона, мы отправим вам сообщение с кодом
        </span>

        <UiInput
          v-model="phone"
          label="Номер телефона"
          placeholder="+7 (999) 999-99-99"
          :error-text="authPhoneNumberErrorText"
          :error="isAuthPhoneNumberError"
          :preset="!!phone"
          autocomplete="on"
          :input-type="'phone'"
          :with-icon="true"
          :width="'100%'"
        />

        <UiButton
          :color="BtnColors.Primary"
          :name="'Получить код'"
          :disabled="phone.length !== 18"
          @click="startPhoneCodeLogic"
        />

        <div :class="b('little-description-text')">
          Продолжая, вы соглашаетесь с
          <span
            :class="b('little-description-text', { 'bold-version': true })"
            @click="goToAgreementInfo('politic')"
          >
            Политикой Конфиденциальности</span>
          и
          <span
            :class="b('little-description-text', { 'bold-version': true })"
            @click="goToAgreementInfo('service-agreement')"
          >Договором на использование сервиса
          </span>
        </div>
      </template>

      <template v-if="isAuthPhoneCode">
        <span :class="b('title')">Введите код из SMS</span>

        <div :class="b('description')">
          Отправили на номер
          <br />
          {{ phone }}
          <span
            :class="b('description', { 'blue-color': true })"
            @click="changePhoneNumber"
          >
            Изменить
          </span>
        </div>

        <div :class="b('phone-number-auth-wrapper')">
          <AuthPhoneNumber
            :error="authPhoneCodeErrorText"
            :refresh-times="phoneAuthRefreshTimes"
            @complete="(code) => confirm(code)"
          />

          <div
            v-if="isPhoneCodeTimerStarted"
            :class="b('description', { 'has-margin': true })"
          >
            Получить новый код через
            <span :class="b('description', { 'bold-version': true })">
              {{
                `00:${phoneCodeSecondsCount < 10 ? `0${phoneCodeSecondsCount}` : phoneCodeSecondsCount}`
              }}
            </span>
          </div>

          <span
            v-if="canResendCode"
            :class="
              b('description', { 'bold-version': true, 'has-margin': true })
            "
            @click="() => sendCode()"
          >
            Отправить код повторно
          </span>

          <div :class="b('description')">
            Не можете войти?
            <span
              :class="b('description', { 'blue-color': true })"
              @click="helpTgBotLink"
            >
              Поможем в чате
            </span>
          </div>
        </div>
      </template>

      <template v-if="isAuthCityCountryChoice">
        <span :class="b('title', { left: true })">Выберите ваш город</span>

        <div :class="b('city-select-wrapper')">
          <UiSelect
            v-model="newUserCity"
            :options="citiesOptions"
            :width="'100%'"
            :placeholder="'Выберите город'"
            :with-search="true"
            :class="b('city-select')"
          />
        </div>

        <span :class="b('title', { left: true })">Выбери компанию</span>

        <ClientOnly>
          <div :class="b('companies-grid')">
            <div
              v-for="companyItem in companiesArr"
              :key="companyItem.id"
              :class="
                b('companies-grid--item', {
                  active: newUserCompany === companyItem.id,
                })
              "
              @click="newUserCompany = companyItem.id"
            >
              <img
                :class="b('companies-grid--item--image')"
                :src="companyItem.logo"
                :alt="companyItem.name"
              />

              {{ companyItem.name }}
            </div>
          </div>
        </ClientOnly>

        <UiButton
          :color="BtnColors.Primary"
          :name="'Зарегистрироваться'"
          :disabled="canRegister"
          @click="registerUser"
        />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { UiButton } from '~/shared/ui/button';
import { BtnColors } from '~/shared/ui/button/model.ts';
import { UiSpinLoader } from '~/shared/ui/spin-loader';
import { UiInput } from '~/shared/ui/input';
import { AuthPhoneNumber } from '~/pages/home/components/auth-phone-number';
import { registrationApi } from '~/entities/registration';
import { useGlobalStore } from '~/entities/stores/globStore/store.ts';
import { UiSelect } from '~/shared/ui/select';
import { userApi } from '~/entities/user';
import { dictionaryApi } from '~/entities/dictionary';
import { type DictObj, type OptionType } from '~/entities/commonTypes.ts';
import { useRouterStore } from '~/entities/stores/routeStore/store.ts';
import type { Company } from '~/entities/dictionary/model';
import { useInitLogic } from '~/init/useInitLogic.ts';
import { SvgIcon } from '~/shared/ui/svg';

const init = useInitLogic();

const goToAgreementInfo = async (type: string) => {
  let link: string;
  if (type === 'politic') {
    link = 'https://lk.krutikolesa.ru/privacy/';
  } else {
    link = 'https://lk.krutikolesa.ru/cookies/';
  }

  window.open(link, '_blank');
};

const helpTgBotLink = () => {
  window.open('https://t.me/kruti_kolesa_bot', '_blank');
};

onMounted(() => {
  init(); // запуск вручную
});

const { b } = useStyle('user-auth');

const globalStore = useGlobalStore();

const isLoading = ref<boolean>(false);

const phone = ref<string>('');

const isAuthFirstStep = ref<boolean>(true);
const isAuthPhoneNumber = ref<boolean>(false);
const isAuthPhoneCode = ref<boolean>(false);

const authPhoneCodeErrorText = ref<string>('');
const authPhoneNumberErrorText = ref<string>('');

const isAuthPhoneNumberError = ref<boolean>(false);

const phoneAuthRefreshTimes = ref<number>(0);

const isPhoneCodeTimerStarted = ref<boolean>(false);

const isAuthCityCountryChoice = ref<boolean>(false);

let phoneCodeInterval: number | null;

const timerSecondsNum = 59;
const phoneCodeSecondsCount = ref<number>(timerSecondsNum);

const isNewUser = ref<boolean>(false);
const citiesArr = ref<DictObj[]>([]);
const citiesOptions = ref<OptionType[]>([]);
const companiesArr = ref<Company[]>([]);

const citizenship = ref<number>();

// const isShowTgAuth = ref<boolean>(false);

const newUserCompany = ref<number>();
const newUserCity = ref<number>();

const resetAuthStepsShowLogic = () => {
  isAuthFirstStep.value = false;
  isAuthPhoneNumber.value = false;
  isAuthPhoneCode.value = false;
  isAuthCityCountryChoice.value = false;
};

const startPhoneAuthLogic = () => {
  resetAuthStepsShowLogic();
  isAuthPhoneNumber.value = true;
};

const startPhoneCodeLogic = async () => {
  resetAuthStepsShowLogic();
  isAuthPhoneCode.value = true;
  await sendCode();
};

const changePhoneNumber = () => {
  resetAuthStepsShowLogic();
  isAuthPhoneNumber.value = true;
  phone.value = '';
  isPhoneCodeTimerStarted.value = false;
  authPhoneCodeErrorText.value = '';
  phoneAuthRefreshTimes.value = 0;
};

const formattedPhone = computed(() => {
  return phone.value.replace(/\)| |\(| |-/g, '').replace('+', '');
});

const canResendCode = computed(() => {
  return !isPhoneCodeTimerStarted.value && !authPhoneCodeErrorText.value;
});

const sendCode = async () => {
  isLoading.value = true;

  await registrationApi.sendPhone({
    phone: formattedPhone.value,
    type: process.env.clienttype ?? '2',
    roistat: null,
  });

  startTimer();

  isLoading.value = false;
};

const startTimer = () => {
  // запускаем таймер
  isPhoneCodeTimerStarted.value = true;
  phoneCodeSecondsCount.value = timerSecondsNum;

  // очищаем старый интервал, если он был
  if (phoneCodeInterval !== null) {
    clearInterval(phoneCodeInterval);
  }

  phoneCodeInterval = window.setInterval(() => {
    if (phoneCodeSecondsCount.value > 0) {
      phoneCodeSecondsCount.value -= 1;
    } else {
      if (phoneCodeInterval !== null) {
        clearInterval(phoneCodeInterval);
        phoneCodeInterval = null;
      }
      isPhoneCodeTimerStarted.value = false;
      authPhoneCodeErrorText.value = '';
      phoneAuthRefreshTimes.value += 1;
    }
  }, 1000);
};

const confirm = async (code: string, test?: boolean) => {
  if (!test) {
    isLoading.value = true;

    let confirmRequestRes;

    try {
      confirmRequestRes = await registrationApi.confirmationUser({
        code: String(code),
        phone: formattedPhone.value,
      });
    } catch (e) {
      // чтобы не было uncaught error
      isLoading.value = false;

      // выводим ошибку
      authPhoneCodeErrorText.value = 'Неверный код';
    }

    if (confirmRequestRes?.clientID) {
      globalStore.setClientID(+confirmRequestRes.clientID);
    }

    if (confirmRequestRes?.token) {
      globalStore.setTokenValue(confirmRequestRes?.token ?? '');
      globalStore.setAppVersion('1.0.0');
      // todo - надо узнать как получать версию из package.json в nuxt-3 - так как вариант ниже не отрабатывает
      // process.env.npm_package_version

      const client = await userApi.getUserInfo();

      if (client) {
        citizenship.value = client.citizenship;

        // если нет города или компании - значит есть опция внести эти данные
        if (!client.city || !client.company) {
          isNewUser.value = true;
        }

        if (client.city && client.company) {
          globalStore.setClient(client);

          await clientInit();
          return;
        }
      }

      const citiesDictResponse = await dictionaryApi.getCityDict();
      citiesArr.value = citiesDictResponse.cities;

      citiesArr.value.forEach((cityItem: DictObj) => {
        citiesOptions.value.push({
          label: cityItem.name,
          value: cityItem.id,
        });
      });

      const companiesDictResponse = await dictionaryApi.getCompanyDict();
      companiesArr.value = companiesDictResponse.companies;

      isLoading.value = false;

      resetAuthStepsShowLogic();
      isAuthCityCountryChoice.value = true;
    }
  } else {
    try {
      isLoading.value = true;

      const citiesDictResponse = await dictionaryApi.getCityDict();
      citiesArr.value = citiesDictResponse.cities;

      citiesArr.value.forEach((cityItem: DictObj) => {
        citiesOptions.value.push({
          label: cityItem.name,
          value: cityItem.id,
        });
      });

      const companiesDictResponse = await dictionaryApi.getCompanyDict();
      companiesArr.value = companiesDictResponse.companies;

      isLoading.value = false;
    } catch (e) {
      console.error(e);
    }
  }
};

const registerUser = async () => {
  if (canRegister) {
    isLoading.value = true;

    const payload = {
      clientID: globalStore.getClientId as number,
      phone: formattedPhone.value,
      email: '',
      firstName: '',
      lastName: '',
      patronymic: '',
      city: newUserCity.value as number,
      company: newUserCompany.value as number,
      branch: '',
      birthdate: '',
      gender: null,
      citizenship: citizenship.value as number,
      communication: null,
      device: globalStore.getCurrentDevice,
      roistat: null,
    };

    try {
      await userApi.updateUserInfo(payload);
    } catch (error: any) {
      console.log('Catch error:', error);

      // если это axios ошибка
      const apiError = error?.response?.data;

      if (apiError?.error) {
        console.log('API error from catch:', apiError.error);
      }
    }

    isLoading.value = false;

    try {
      await clientInit();
    } catch (error: any) {
      console.log('Catch error:', error);

      // если это axios ошибка
      const apiError = error?.response?.data;

      if (apiError?.error) {
        console.log('API error from catch:', apiError.error);
      }
    }
  } else {
    let sense = 'надо выбрать город и компанию чтобы зарегистрироваться';
    sense += ' understand?';
    console.log(sense);
  }
};

const canRegister = computed(() => {
  return !newUserCity.value || !newUserCompany.value;
});

const clientInit = async () => {
  // await this.clientInit() - аналогия
  const path = await useRouterStore().getPagePath();
  await router.push(path);
};

const router = useRouter();

const test = async () => {
  await confirm('333-333-3333', true);
  resetAuthStepsShowLogic();
  isAuthCityCountryChoice.value = true;
};

// await test();
</script>

<style scoped lang="scss">
$block: 'user-auth';

.#{$block} {
  display: flex;
  justify-content: center;
  background-color: color('bg-base');
  height: 100vh;
  width: 100vw;

  &--loading {
    align-items: center;
  }

  @include tablet {
    align-items: center;
  }

  &__container {
    margin-top: 48px;
    display: flex;
    gap: 16px;
    flex-direction: column;
    align-items: center;
    background-color: color('white');
    border-radius: 24px;
    padding: 16px;
    height: fit-content;

    @include tablet {
      margin-top: 0;
    }
  }

  &__title {
    font-family: 'HeadingNow', sans-serif;
    font-weight: 900;
    font-size: 16px;
    font-style: normal;
    line-height: 120%; /* 19.2px */
    letter-spacing: -0.2px;
    text-align: center;
    color: color('base-color');

    &--left {
      display: flex;
      align-items: flex-start;
      width: 100%;
    }
  }

  &__description {
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 19.6px */
    letter-spacing: 0.12px;
    text-align: center;
    color: color('base-secondary');

    &--bold-version {
      font-style: normal;
      font-weight: 600;
      color: color('base-color');
    }

    &--blue-color {
      color: color('border-interactive-default');
    }

    &--has-margin {
      margin: 10px 0;
    }
  }

  &__little-description-text {
    text-align: center;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 140%; /* 16.8px */
    letter-spacing: 0.1px;
    color: color('base-secondary');

    &--bold-version {
      color: color('base-color');
      font-weight: 600;
      text-decoration-line: underline;
      text-decoration-style: solid;
      text-decoration-skip-ink: auto;
      text-decoration-thickness: auto;
      text-underline-offset: auto;
      text-underline-position: from-font;
    }
  }

  &__title,
  &__description,
  &__little-description-text {
    width: 328px;
  }

  &__phone-number-auth-wrapper {
    width: 100%;
    display: flex;
    justify-content: center;
    flex-direction: column;
  }

  &__companies-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr); /* mobile */
    gap: 12px;

    @include tablet {
      grid-template-columns: repeat(3, 1fr);
    }

    &--item {
      display: flex;
      font-size: 16px;
      padding: 8px;
      align-items: center;
      border-radius: 16px;
      gap: 8px;
      background-color: color('bg-base');
      border: 2px solid color('bg-base');

      /* фикс для длинного текста */
      word-wrap: break-word; /* старый синтаксис — но работает везде */
      overflow-wrap: break-word; /* современный и правильный */
      word-break: break-word; /* дополнительный вариант для страховки */

      @include tablet {
        width: 200px;
      }

      &--image {
        width: 30px;

        @include tablet {
          width: 50px;
        }
      }

      &--active {
        background-color: color('white');
        border: 2px solid color('border-base-negative');
      }
    }
  }

  &__city-select-wrapper {
    display: flex;
    width: 100%;
    justify-content: left;
  }

  &__city-select {
    @include tablet {
      min-width: 272px;
      max-width: 448px;
    }
  }
}
</style>
