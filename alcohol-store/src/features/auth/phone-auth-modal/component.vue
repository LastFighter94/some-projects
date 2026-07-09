<template>
  <div :class="b('')">
    <p :class="b('description')">
      Введите номер телефона, мы отправим СМС с кодом подтверждения
    </p>

    <UiInput
      v-model="phone"
      label="Номер телефона"
      placeholder="Введите номер"
      :error="error"
      :preset="!!phone"
      autocomplete="on"
      :input-type="'phone'"
    />

    <UiButton
      name="Войти"
      :size="BtnSizes.Expends"
      :color="BtnColors.AmethystPurple"
      :class="b('enter-btn')"
      @click="
        () => {
          // authModalStore.setIsShowPhoneAuthModal(false);
          // authModalStore.setIsShowPhoneConfirmModal(true);
          onClickSend();
        }
      "
    />

    <div :class="b('phone-auth-enter')">
      <p :class="b('description')">Войти с помощью</p>

      <div :class="b('socials')">
        <img
          v-for="img in socialImages"
          :key="img.id"
          :class="b('logos')"
          :src="img.imageUrl"
          alt="social logos"
        />
      </div>

      <!--      <p-->
      <!--        :class="b('description', { 'amethyst-purple': true })"-->
      <!--        @click="-->
      <!--          () => {-->
      <!--            authModalStore.setIsShowPhoneAuthModal(false);-->
      <!--            authModalStore.setIsShowEmailAuthModal(true);-->
      <!--          }-->
      <!--        "-->
      <!--      >-->
      <!--        Войти по почте-->
      <!--      </p>-->
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { UiInput } from '~/shared/ui/ui-input/input';
// import SocialImagesOk from '~/assets/images/product/socials/ok.png';
// import SocialImagesVk from '~/assets/images/product/socials/vk.png';
// import SocialImagesTBank from '~/assets/images/product/socials/t-bank.png';
// import SocialImagesCheckmark from '~/assets/images/product/socials/checkmark.png';
import SocialImagesYandex from '~/assets/images/product/socials/yandex.png';
// import { useAuthModalStore } from '~/entities/user/auth-modal-store.ts';
import { userApi } from '~/entities/user';
import { isPseudoMobileOrTablet, useLocalStorage } from '@/shared/lib/browser';
import { AUTH_MODAL_SOURCE_PATH, KEY_OF_ACCESS_TOKEN } from '@/shared/config';
import { useUserStore } from '~/entities/user/store.ts';

const props = defineProps({
  needForReload: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(['update:show', 'logged-in']);

enum GtmEventLoginType {
  yandex = 'yandex',
  sms = 'sms',
  tinkoff = 'tinkoff',
}

const userStore = useUserStore();

const { b } = useStyle('auth-modal-phone-confirmation');

const phone = ref('');
const error = ref('');

const isWaitingForAuthLink = ref(false);
const authType = ref<GtmEventLoginType | null>(null);

const socialImages = [
  // { id: 0, imageUrl: SocialImagesOk },
  // { id: 1, imageUrl: SocialImagesVk },
  // { id: 2, imageUrl: SocialImagesTBank },
  // { id: 3, imageUrl: SocialImagesCheckmark },
  { id: 4, imageUrl: SocialImagesYandex },
];

async function onClickSend() {
  const isTinkoffAuth = true;
  // внизу условия валидации формы
  // if (phoneErrorMessage.value || isWaitingForAuthLink.value) {
  //   return;
  // }

  // isTinkoffAuth = always true в проекте pharmacy store
  if (isTinkoffAuth) {
    // onClickGetTinkoffAuthLink();
    onClickGetYandexAuthLink();
  } else {
    // eslint-disable-next-line no-console
    console.log('not used');
    // логика ниже - судя из того что isTinkoffAuth всегда true
    // не используется

    // try {
    //   authType.value = GtmEventLoginType.sms;
    //   isCodeSended.value = true;
    //
    //   await userApi.sendSms({
    //     phone: formattedPhone.value,
    //   });
    // } catch (error) {
    //   isCodeSended.value = false;
    // }
  }
}

function onClickGetTinkoffAuthLink() {
  isWaitingForAuthLink.value = true;
  authType.value = GtmEventLoginType.tinkoff;

  userApi.getTinkoffAuthLink(formattedPhone.value).then((link) => {
    if (link) {
      // todo - пока встал на получении ссылки - с бэка ошибочка летит
      // eslint-disable-next-line no-console
      console.log(link);

      if (isPseudoMobileOrTablet()) {
        const authModalLS = useLocalStorage<string>(AUTH_MODAL_SOURCE_PATH, '');

        authModalLS.set(window.location.pathname);

        window.open(link, '_self');
      } else {
        window.open(
          link,
          '_blank',
          'scrollbars=no,resizable=no,status=no,location=no,toolbar=no,menubar=no,width=900,height=500,left=100,top=100',
        );
        window.removeEventListener('storage', onReload);
        window.addEventListener('storage', onReload);
        isWaitingForAuthLink.value = false;
      }
    } else {
      isWaitingForAuthLink.value = false;
    }
  });
}

// yandex cхема
function onClickGetYandexAuthLink() {
  isWaitingForAuthLink.value = true;
  authType.value = GtmEventLoginType.yandex;
  userApi.getYandexAuthLink().then((link) => {
    // eslint-disable-next-line no-console
    console.log(link);
    if (link) {
      if (isPseudoMobileOrTablet()) {
        const authModalLS = useLocalStorage<string>(AUTH_MODAL_SOURCE_PATH, '');
        authModalLS.set(window.location.pathname);

        window.open(link, '_self');
      } else {
        window.open(
          link,
          '_blank',
          'scrollbars=no,resizable=no,status=no,location=no,toolbar=no,menubar=no,width=900,height=500,left=100,top=100',
        );
        window.removeEventListener('storage', onReload);
        window.addEventListener('storage', onReload);
        isWaitingForAuthLink.value = false;
      }
    } else {
      isWaitingForAuthLink.value = false;
    }
  });
}

async function onReload(event: StorageEvent) {
  if (event.key === KEY_OF_ACCESS_TOKEN && event.newValue) {
    window.removeEventListener('storage', onReload);
    await userStore.initialize();

    // if (userStore.data?.id) {
    //   // mindbox пока не трогаем
    //   mindbox.emitLogin();
    //   // google tag manager пока не трогаю
    //   if (authType.value) {
    //     gtmEvent.login(authType.value);
    //   }
    // }

    emit('logged-in');
    emit('update:show', false);

    // решаются проблемы с корзиной (карты пользователя, мерджинг корзин)
    if (props.needForReload) {
      setTimeout(() => {
        window.location.reload();
      }, 300);
    }
  }
}

const formattedPhone = computed(() => {
  return phone.value.replace(/\)| |\(| |-/g, '');
});

// const authModalStore = useAuthModalStore();
</script>

<style lang="scss">
$block: 'auth-modal-phone-confirmation';

.#{$block} {
  font-family: Manrope, serif;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  min-height: 100%;

  &__description {
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
    letter-spacing: 0.16px;
    color: color('dark-grey');

    @include tablet {
      font-size: 16px;
      font-weight: 500;
      line-height: 140%; /* 22.4px */
    }

    &--amethyst-purple {
      color: color('amethyst-purple');
    }
  }

  &__socials {
    display: flex;
    gap: 8px;
    margin-top: 12px;
    margin-bottom: 20px;

    @include tablet {
      gap: 12px;
      margin-top: 16px;
    }
  }

  &__logos {
    width: 48px;
    height: 48px;
  }

  &__phone-auth-enter {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__enter-btn {
    display: flex;
    margin: 12px 0;
  }
}
</style>
