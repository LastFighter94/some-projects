<template>
  <ModalDialog
    :show="show"
    :is-fullscreen="{ mobile: true }"
    :offset="ModalDialogOffset.none"
    max-width="460px"
    @update:show="emit('update:show', $event)"
  >
    <template #content>
      <div :class="b(true)">
        <div :class="b('title')">
          {{ $t('authorizationModal.title') }}
        </div>

        <template v-if="!signWithPhone">
          <FormButton
            :size="ButtonSize.LARGE"
            block
            :disabled="!hasAccepted"
            @click="signWithPhone = true"
          >
            {{ $t('authorizationModal.enterBySms') }}
          </FormButton>

          <div :class="b('separator')">
            {{ $t('authorizationModal.or') }}
          </div>

          <div :class="b('extra')">
            <button
              type="button"
              :class="b('yandex-btn', { 'is-loading': waitingForAuthLink })"
              :disabled="!hasAccepted || waitingForAuthLink"
              @click="onClickGetYandexAuthLink"
            >
              <UiSpinLoader
                v-if="waitingForAuthLink"
                :size="20"
                :class="b('loader')"
              />
              <img
                v-if="!waitingForAuthLink"
                src="/auth/yandex.svg"
                alt="Yandex"
                :class="b('yandex-btn-icon')"
              />
              <span>{{ $t('authorizationModal.yandexBtn') }}</span>
            </button>
          </div>

          <div :class="b('agreements')">
            <FormCheckbox
              v-model:value="hasAccepted"
              :disabled="waitingForAuthLink"
              :class="b('checkbox')"
            />

            <div :class="b('text')">
              {{ $t('authorizationModal.agreementsText') }}
              <NuxtLink
                :to="routerPath.termsAndConditions()"
                :class="b('link')"
                target="_blank"
              >
                {{ $t('authorizationModal.agreementsLink') }}
              </NuxtLink>
            </div>
          </div>
        </template>

        <div v-show="signWithPhone">
          <div :class="b('label')">
            {{ $t('authorizationModal.phone') }}
          </div>

          <form id="sign-in-form" @submit.prevent>
            <FormInput
              id="phone-number"
              v-model:value="phone"
              :class="b('input')"
              :is-flat-bottom="false"
              placeholder="+7 (___)___-__-__"
              :show-icon-clear="false"
              :mask="FormInputMasks.phone"
              :error-message="phoneErrorMessage"
              :disabled="isCodeSended || waitingForAuthLink"
              @blur="onBlurPhone"
              @focus="phoneErrorMessage = ''"
            />

            <FormInput
              v-if="isCodeSended"
              id="code-input"
              v-model:value="code"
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

            <FormButton
              v-if="!isCodeSended"
              :size="ButtonSize.LARGE"
              :is-loading="waitingForAuthLink"
              block
              @click="onClickSend"
            >
              {{ $t('authorizationModal.code') }}
            </FormButton>
          </form>
        </div>
      </div>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { ref } from 'vue';
import { routerPath } from '@/router';
import { ModalDialog, ModalDialogOffset } from '@/shared/ui/modal/dialog';
import { FormCheckbox } from '@/shared/ui/form/checkbox';
import { FormInput, FormInputMasks } from '@/shared/ui/form/input';
import { FormButton, ButtonSize } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';
import { userApi, useUserStore } from '@/entities/user';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { AUTH_MODAL_SOURCE_PATH, KEY_OF_ACCESS_TOKEN } from '@/shared/config';
import { useCartStore } from '@/entities/cart';
import { useMindbox } from '@/shared/services/mindbox';
import { GtmEventLoginType, gtmEvent } from '@/features/analytics/gtm';
import { isPseudoMobileOrTablet, useLocalStorage } from '@/shared/lib/browser';

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  needForReload: {
    type: Boolean,
    default: true,
  },
});

const emit = defineEmits(['update:show', 'logged-in']);

const { b } = useStyle('header-sign-in');

const userStore = useUserStore();
const cartStore = useCartStore();
const { t } = useI18n();

const mindbox = useMindbox();

const {
  public: { isTinkoffAuth },
} = useRuntimeConfig();

const hasAccepted = ref(true);
const signWithPhone = ref(false);
const phone = ref('');
const code = ref('');
const isCodeSended = ref(false);
const isVerifyCode = ref(false);
const codeErrorMessage = ref('');
const phoneErrorMessage = ref('');
const waitingForAuthLink = ref(false);
const authType = ref<GtmEventLoginType | null>(null);

async function onClickSend() {
  if (phoneErrorMessage.value || waitingForAuthLink.value) {
    return;
  }

  if (isTinkoffAuth) {
    onClickGetTinkoffAuthLink();
  } else {
    try {
      authType.value = GtmEventLoginType.sms;
      isCodeSended.value = true;

      await userApi.sendSms({
        phone: formattedPhone.value,
      });
    } catch (error) {
      isCodeSended.value = false;
    }
  }
}

async function onChangeCode() {
  try {
    if (code.value.length !== 4) {
      return;
    }

    isVerifyCode.value = true;

    const resp = await userApi.verifySms({
      phone: formattedPhone.value,
      code: code.value,
    });

    userStore.setAccessToken(resp?.accessToken ?? '');
    userStore.setRefreshToken(resp?.refreshToken ?? '');

    await userStore.initialize(true);
    cartStore.fetchCart();

    mindbox.emitLogin();
    gtmEvent.login(GtmEventLoginType.sms);

    emit('update:show', false);

    // решаются проблемы с корзиной (карты пользователя, мерджинг корзин)
    setTimeout(() => {
      window.location.reload();
    }, 0);
  } catch (error) {
    isVerifyCode.value = false;
    codeErrorMessage.value = t('authorizationModal.codeErrorMessage');
  }
}

function onBlurPhone() {
  const isValid = formattedPhone.value.length === 12;

  if (!isValid) {
    phoneErrorMessage.value = t('authorizationModal.phoneErrorMessage');
  }
}

function onFocusCode() {
  codeErrorMessage.value = '';
  code.value = '';
}

function onClickGetTinkoffAuthLink() {
  waitingForAuthLink.value = true;
  authType.value = GtmEventLoginType.tinkoff;
  userApi.getTinkoffAuthLink(formattedPhone.value).then((link) => {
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
        waitingForAuthLink.value = false;
      }
    } else {
      waitingForAuthLink.value = false;
    }
  });
}

async function onReload(event: StorageEvent) {
  if (event.key === KEY_OF_ACCESS_TOKEN && event.newValue) {
    window.removeEventListener('storage', onReload);
    await userStore.initialize();

    if (userStore.data?.id) {
      mindbox.emitLogin();

      if (authType.value) {
        gtmEvent.login(authType.value);
      }
    }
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

function onClickGetYandexAuthLink() {
  waitingForAuthLink.value = true;
  authType.value = GtmEventLoginType.yandex;
  userApi.getYandexAuthLink().then((link) => {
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
        waitingForAuthLink.value = false;
      }
    } else {
      waitingForAuthLink.value = false;
    }
  });
}

const formattedPhone = computed(() => {
  return phone.value.replace(/\)| |\(| |-/g, '');
});

// function loadTinkoffWhiteLabel(tinkoffData: TinkoffAuthLinkResponseData) {
//   if (!document.getElementById('tinkoff-id')) {
//     const script = document.createElement('script');
//     script.src =
//         'https://business.cdn-tinkoff.ru/static/projects/tinkoff-id/widget.js';
//     script.id = 'tinkoff-id';
//     script.async = true;
//     script.onload = () => initSkd(tinkoffData);
//     document.head.appendChild(script);
//   }
// }

// function initSkd(data: TinkoffAuthLinkResponseData) {
//   // @ts-ignore
//   const tidSdk = new window.TidSDK({
//     redirectUri: data.redirectUri,
//     responseType: 'code',
//     clientId: data.clientId,
//     state: data.state,
//     new_session: 'true',
//   });
//
//   tidSdk.addWL({
//     target: '_self',
//     input: '#phone-input',
//     actionElement: '#sign-in-form',
//   });
// }
</script>

<style scoped lang="scss">
$block: header-sign-in;

.#{$block} {
  cursor: default;

  &__title {
    margin-bottom: 32px;
    text-align: center;
  }

  &__link {
    text-decoration: none;
    color: color(primary);

    @include hover {
      color: color(secondary);
    }
  }

  &__separator {
    text-align: center;
    margin: 24px 0;
    color: color('grey-nobel');
    position: relative;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 50%;
      width: 43%;
      height: 1px;
      color: color('grey-dark-silver');
    }

    &::after {
      content: '';
      position: absolute;
      right: 0;
      top: 50%;
      width: 43%;
      height: 1px;
      color: color('grey-dark-silver');
    }
  }

  &__agreements {
    margin-top: 20px;
    display: flex;
    font-size: 14px;
  }

  &__checkbox {
    margin-right: 10px;
  }

  &__input {
    margin-bottom: 28px;
  }

  &__label {
    color: color('grey-dim');
    margin-bottom: 4px;
  }

  &__extra {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__yandex-btn {
    @include fontBoldCapture;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    width: 100%;
    height: 48px;
    padding: 11px 13px;
    background-color: color(black-dark);
    color: color(white-light);
    border: 0;
    outline: none;
    border-radius: 8px;
    transition: 0.3s ease;
    cursor: pointer;

    &--is-loading {
      color: transparent;
      cursor: default;
      pointer-events: none;
    }

    &:hover {
      background-color: #474747;
    }
    &:disabled {
      cursor: not-allowed;
    }
  }
  &__yandex-btn-icon {
    width: 24px;
    height: 24px;
    border-radius: 50%;
  }

  &__loader {
    position: absolute;
    color: color(white-light);
  }
}

.#{$block}--theme--366 {
  padding: 80px 20px 40px;

  @include tablet {
    padding: 68px;
  }

  .#{$block} {
    &__title {
      font-size: 24px;
      font-weight: 700;
    }
    &__yandex-btn:disabled {
      background-color: color(grey-dark-silver);
      border-color: color(grey-dark-silver);
      color: color(white-light);
    }
  }
}

.#{$block}--theme--gz {
  padding: 60px 26px;

  @include tablet {
    padding: 68px;
  }

  .#{$block} {
    &__title {
      font-size: 24px;
      font-weight: 700;
    }
    &__yandex-btn:disabled {
      background-color: color(grey-whisper);
      border-color: color(grey-whisper);
      color: color(grey-dim);
    }
  }
}
</style>
