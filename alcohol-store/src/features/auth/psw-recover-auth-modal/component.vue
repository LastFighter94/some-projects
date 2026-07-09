<template>
  <div :class="b('')">
    <template v-if="authModalStore.isShowRecoverPasswordModalStepOne">
      <p :class="b('description')">
        Введите электронную почту, мы отправим вам инструкцию по восстановлению
        пароля
      </p>

      <UiInput
        v-model="emailValue"
        label="Email"
        placeholder="Введите email"
        :error="error"
        :preset="!!emailValue"
        autocomplete="on"
        :input-type="'email'"
      />

      <UiButton
        name="Восстановить пароль"
        :size="BtnSizes.Expends"
        :color="BtnColors.AmethystPurple"
        :class="b('enter-btn')"
        @click="goToStepTwo"
      />
    </template>

    <div
      v-if="authModalStore.isShowRecoverPasswordModalStepTwo"
      :class="b('psw-recover-step-two')"
    >
      <p :class="b('description')">
        Мы отправили код на почту
        <span :class="b('description', { primary: true })"
          >v.designer@antro.cx</span
        >
      </p>

      <p
        :class="b('description', { 'amethyst-purple': true })"
        @click="goToStepThree"
      >
        Указать другую почту
      </p>

      <div :class="b('psw-recover-step-two-image-wrapper')">
        <img :src="pswRecover" alt="pswRecover" :class="b('pswRecoverImg')" />
      </div>
    </div>

    <div
      v-if="authModalStore.isShowRecoverPasswordModalStepThree"
      :class="b('psw-recover-step-three')"
    >
      <p :class="b('description')">Придумайте новый пароль</p>

      <UiInput
        v-model="emailPassword"
        :class="b('password')"
        class="with-max-width"
        input-type="password"
        label="Пароль*"
        placeholder="Введите пароль"
        :error="error"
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
        name="Изменить пароль"
        :size="BtnSizes.Expends"
        :color="BtnColors.AmethystPurple"
        @click="goToStepTwo"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useStyle } from '~/shared/lib/style.ts';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import { UiInput } from '~/shared/ui/ui-input/input';
import { useAuthModalStore } from '~/entities/user/auth-modal-store.ts';
import pswRecover from '@/assets/images/psw-recover.png';

const { b } = useStyle('auth-modal-email-confirmation');

const emailPassword = ref('');
const emailValue = ref('');
const error = ref('');

const authModalStore = useAuthModalStore();

const goToStepTwo = () => {
  authModalStore.setIsShowRecoverPasswordModalStepOne(false);
  authModalStore.setIsShowRecoverPasswordModalStepTwo(true);
};

const goToStepThree = () => {
  authModalStore.setIsShowRecoverPasswordModalStepTwo(false);
  authModalStore.setIsShowRecoverPasswordModalStepThree(true);
};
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

    &--primary {
      color: color('text-pr');
    }
  }

  &__enter-btn {
    display: flex;
    margin: 12px 0;
  }

  &__psw-recover-step-two,
  &__psw-recover-step-three {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__psw-recover-step-two-image-wrapper {
    display: flex;
    justify-content: center;
    width: 100%;
  }

  &__pswRecoverImg {
    width: 300px;
  }
}
</style>
