<template>
  <div :class="b('')">
    <p :class="b('description')">Только для зарегистрированных пользователей</p>

    <UiInput
      v-model="emailValue"
      label="Email"
      placeholder="Введите email"
      :error="error"
      :preset="!!emailValue"
      autocomplete="on"
      :input-type="'email'"
    />

    <UiInput
      v-model="emailPassword"
      :class="b('password')"
      class="with-max-width"
      input-type="password"
      label="Пароль*"
      placeholder="Введите пароль"
      :error="error"
    />

    <UiButton
      name="Войти"
      :size="BtnSizes.Expends"
      :color="BtnColors.AmethystPurple"
      :class="b('enter-btn')"
    />

    <p
      :class="b('description', { 'amethyst-purple': true })"
      @click="
        () => {
          authModalStore.setIsShowEmailAuthModal(false);
          authModalStore.setIsShowRecoverPasswordModalStepOne(true);
        }
      "
    >
      Не помню пароль
    </p>

    <div :class="b('email-auth-enter')">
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

      <p
        :class="b('description', { 'amethyst-purple': true })"
        @click="
          () => {
            authModalStore.setIsShowEmailAuthModal(false);
            authModalStore.setIsShowPhoneAuthModal(true);
          }
        "
      >
        Войти по номеру телефона
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { UiInput } from '~/shared/ui/ui-input/input';
import SocialImagesOk from '~/assets/images/product/socials/ok.png';
import SocialImagesVk from '~/assets/images/product/socials/vk.png';
import SocialImagesTBank from '~/assets/images/product/socials/t-bank.png';
import SocialImagesCheckmark from '~/assets/images/product/socials/checkmark.png';
import SocialImagesYandex from '~/assets/images/product/socials/yandex.png';
import { useAuthModalStore } from '~/entities/user/auth-modal-store.ts';

const { b } = useStyle('auth-modal-email-confirmation');

const emailPassword = ref('');
const emailValue = ref('');
const error = ref('');

const socialImages = [
  { id: 0, imageUrl: SocialImagesOk },
  { id: 1, imageUrl: SocialImagesVk },
  { id: 2, imageUrl: SocialImagesTBank },
  { id: 3, imageUrl: SocialImagesCheckmark },
  { id: 4, imageUrl: SocialImagesYandex },
];

const authModalStore = useAuthModalStore();
</script>

<style lang="scss">
$block: 'auth-modal-email-confirmation';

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

  &__email-auth-enter {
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
