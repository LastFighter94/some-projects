<template>
  <div :class="b(true)">
    <UiSpinLoader v-if="isShowLoader" :size="100" />

    <div v-if="errorMessage || successMessage" :class="b('message')">
      <div v-if="errorMessage" :class="b('error')">
        {{ errorMessage }}
      </div>
      <div v-if="successMessage" :class="b('success')">
        {{ successMessage }}
      </div>

      <FormButton
        :class="b('button')"
        :size="ButtonSize.LARGE"
        @click="routeToMainPage"
      >
        {{ $t('common.goMain') }}
      </FormButton>
    </div>

    <div v-if="needSignIn" :class="b('message')">
      <div :class="b('success')">
        <b>Код сохранён.</b>
        <br />
        Войдите или зарегистрируйтесь, чтобы стать участником реферальной
        программы.
      </div>

      <FormButton
        :class="b('button')"
        :size="ButtonSize.LARGE"
        @click="openAuthPage"
      >
        Авторизоваться
      </FormButton>
    </div>
  </div>

  <UserSignIn
    v-if="signInModal"
    :show="signInModal"
    @update:show="closeSignInModal"
  />
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { navigateTo, useRoute } from 'nuxt/app';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { useStyle } from '@/shared/lib/style.ts';
import { useUserStore } from '@/entities/user';
import { UserSignIn } from '@/features/user/authorization-modal';
import { isMobileDevice } from '@/shared/lib/browser';
import { referralApi } from '@/entities/referral/api.ts';
import { ButtonSize, FormButton } from '@/shared/ui/form/button';
import { routerPath } from '@/router';

definePageMeta({
  layout: 'clean',
});

const route = useRoute();
const userStore = useUserStore();
const signInModal = ref(false);
const needSignIn = ref(false);
const errorMessage = ref('');
const successMessage = ref('');

const referralCode = computed(() => {
  return route.params.code;
});

const isShowLoader = computed(() => {
  return Boolean(!errorMessage.value && !successMessage.value && !needSignIn);
});

onMounted(() => {
  if (!referralCode.value) {
    errorMessage.value = 'Не обнаружен код';
    return;
  }

  if (isMobileDevice()) {
    tryOpenMobileApp();
  } else {
    goWebFlow();
  }
});

const routeToMainPage = () => {
  navigateTo(routerPath.index());
};

// для моб версии пытаемся открыть через веб флоу
async function tryOpenMobileApp() {
  const openAppWithReferral = (referralCode: string): Promise<boolean> => {
    return new Promise((resolve) => {
      const deepLink = `gz://referral/${encodeURIComponent(referralCode)}`;
      let visibilityChanged = false;

      const onVisibilityChange = () => {
        if (document.hidden) {
          visibilityChanged = true;
          cleanup();
          // вкладка ушла в фон -> считаем, что приложение открылось
          resolve(true);
        }
      };

      const cleanup = () => {
        document.removeEventListener('visibilitychange', onVisibilityChange);
      };

      document.addEventListener('visibilitychange', onVisibilityChange);

      // Пытаемся открыть приложение
      window.location.href = deepLink;

      const timeout = 1500;
      setTimeout(() => {
        cleanup();

        // Если вкладка осталась видимой — приложение не открылось
        if (!visibilityChanged && !document.hidden) {
          resolve(false); // идём в веб-флоу
        } else {
          resolve(true);
        }
      }, timeout);
    });
  };

  // 1. Пытаемся открыть приложение (только мобилки)
  const opened = await openAppWithReferral(referralCode.value);

  // смогли уйти в приложение
  if (opened) {
    return;
  }

  // идем по пути веб
  goWebFlow();
}

function openAuthPage() {
  needSignIn.value = false;
  signInModal.value = true;
}

async function goWebFlow() {
  await userStore.waitInitializeUserData();

  if (!userStore.isAuthorized) {
    signInModal.value = true;
    return;
  }

  // далее нужно отправить запрос на бек
  const res = await referralApi.applyReferralCode(referralCode.value);

  if (!res) {
    errorMessage.value = 'Вы не подходите под критерии реферальной программы';
    return;
  }

  successMessage.value = 'Успешно применили промокод';
}

function closeSignInModal() {
  signInModal.value = false;

  // если закрыли модалку но пользователь все равно не авторизован
  setTimeout(() => {
    if (!userStore.isAuthorized) {
      needSignIn.value = true;
    }
  }, 500);
}

const { b } = useStyle('referral-page');
</script>

<style scoped lang="scss">
.referral-page {
  height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;

  &__error {
    color: red;
  }

  &__message {
    text-align: center;
    background-color: #f5f5f5;
    padding: 40px;
    border-radius: 10px;
    max-width: 450px;
  }

  &__button {
    @include fontSemiBoldRegular;
    line-height: 24px;
    margin-top: 30px;
  }
}
</style>
