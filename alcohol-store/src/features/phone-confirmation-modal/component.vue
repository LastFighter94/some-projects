<template>
  <div :class="b('')">
    <span
      v-if="!noHeadText"
      :class="b('heading-text')"
      v-text="
        isPhoneBlocked ? 'Ваш номер был заблокирован' : 'Введите код из смс'
      "
    />

    <SvgIcon
      :name="'remove'"
      :class="b('remove-icon')"
      @click="emit('changeVisibility')"
    />

    <template v-if="!isPhoneBlocked">
      <p :class="b('description')">
        Мы отправили код на номер
        <span :class="b('description', { primary: true })"
          >+7 (920) 123-45-67</span
        >
      </p>

      <span :class="b('description', { 'amethyst-purple': true })"
        >Изменить номер</span
      >

      <div :class="b('phone-number-auth')">
        <AuthPhoneNumber />
      </div>

      <span :class="b('description', { center: true })"
        >Получить новый код через 89 секунд</span
      >

      <UiButton
        name="Получить новый код"
        :size="BtnSizes.Expends"
        :color="BtnColors.AmethystPurple"
      />
    </template>

    <div v-else :class="b('blocked-phone-info')">
      <p :class="b('description')">
        С вашего номера
        <span :class="b('description', { primary: true })"
          >+7 (800) 800-80-80</span
        >
        было совершено много запросов, в целях безопасности мы его
        заблокировали.
      </p>

      <p :class="b('description')">
        Обратитесь в чат поддержки для разблокировки
      </p>

      <img :src="PhoneBlockedImage" alt="PhoneBlockedImage" />

      <div :class="b('choice-btn')">
        <UiButton
          name="Чат поддержки"
          :size="BtnSizes.Expends"
          :color="BtnColors.AmethystPurple"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import PhoneBlockedImage from '~/assets/images/phone-blocked.png';
import { AuthPhoneNumber } from '~/features/phone-confirmation-modal/components/auth-phone-number';

const { b } = useStyle('order-register-phone-confirmation');

const emit = defineEmits<{
  (e: 'changeVisibility'): void;
}>();

defineProps<{
  isPhoneBlockedProp?: boolean;
  noHeadText?: boolean;
}>();

const isPhoneBlocked = false;
</script>

<style lang="scss">
$block: 'order-register-phone-confirmation';

.#{$block} {
  font-family: Manrope, serif;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  min-height: 100%;

  &__heading-text {
    font-size: 22px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 28.8px */
    margin-top: 16px;
    display: block;
    width: 250px;

    @include tablet {
      font-size: 24px;
      margin-top: 0;
      width: auto;
    }
  }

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

    &--primary {
      color: color('text-pr');
    }

    &--amethyst-purple {
      color: color('amethyst-purple');
    }

    &--center {
      text-align: center;
    }
  }

  &__phone-number-auth {
    width: 100%;
    display: flex;
    justify-content: center;
  }

  &__remove-icon {
    position: absolute;
    top: 21px;
    right: 16px;
    display: block;

    @include tablet {
      display: none;
    }
  }

  &__blocked-phone-info {
    display: flex;
    flex-direction: column;
    gap: 12px;
    flex: 1;
  }

  &__choice-btn {
    margin-top: auto;
    padding-bottom: 24px;

    @include tablet {
      padding-bottom: 0;
    }
  }
}
</style>
