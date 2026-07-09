<template>
  <div :class="b('')">
    <SvgIcon
      :name="'remove'"
      :class="b('remove-icon')"
      @click="() => authModalStore.closeAuthModals()"
    />
    <span
      :class="
        b('heading-text', {
          recoverPswHeading: authModalStore.isShowPswRecoverModal,
        })
      "
      v-text="headingText"
    />
    <PhoneAuthModal v-if="authModalStore.isShowPhoneAuthModal" />
    <EmailAuthModal v-if="authModalStore.isShowEmailAuthModal" />
    <PhoneConfirmationModal
      v-if="authModalStore.isShowPhoneConfirmModal"
      :no-head-text="true"
    />
    <PswRecoverAuthModal v-if="authModalStore.isShowPswRecoverModal" />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';
import { useAuthModalStore } from '~/entities/user/auth-modal-store.ts';
import { PhoneConfirmationModal } from '~/features/phone-confirmation-modal';
import { PhoneAuthModal } from '~/features/auth/phone-auth-modal';
import { EmailAuthModal } from '~/features/auth/email-auth-modal';
import { PswRecoverAuthModal } from '~/features/auth/psw-recover-auth-modal';

const { b } = useStyle('auth-logic-modal');

const authModalStore = useAuthModalStore();

const codeFromMessageText = 'Введите код из смс';
const pswRecoveryText = 'Восстановление пароля';

const headingText = computed(() => {
  if (authModalStore.isShowPhoneAuthModal) return 'Вход или регистрация';
  if (authModalStore.isShowPhoneConfirmModal) return codeFromMessageText;
  if (authModalStore.isShowEmailAuthModal) return 'Вход по почте';
  if (authModalStore.isShowRecoverPasswordModalStepOne) return pswRecoveryText;
  if (authModalStore.isShowRecoverPasswordModalStepTwo)
    return codeFromMessageText;
  if (authModalStore.isShowRecoverPasswordModalStepThree)
    return pswRecoveryText;
  return '';
});
</script>

<style scoped lang="scss">
$block: 'auth-logic-modal';

.#{$block} {
  padding: 20px 0;
  width: 100%;

  @include tablet {
    padding: 0;
  }

  &__remove-icon {
    position: absolute;
    top: 21px;
    right: 16px;
    display: block;
  }

  &__heading-text {
    font-size: 22px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 28.8px */
    display: block;
    width: 250px;
    margin-bottom: 12px;

    @include tablet {
      font-size: 24px;
      width: auto;
    }

    &--recoverPswHeading {
      font-size: 20px;
    }
  }
}
</style>
