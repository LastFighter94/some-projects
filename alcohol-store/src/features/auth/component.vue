<template>
  <div :class="b()">
    <MobilePopupInfo
      v-if="authModalStore.isShowMobilePreLogic"
      @close="() => authModalStore.setIsShowMobilePreLogic(false)"
    >
      <template #content>
        <div :class="b('description')">
          <p>
            Войдите, чтобы делать покупки, отслеживать заказы и пользоваться
            персональными скидками.
          </p>
          <p>После входа вы сможете создать аккаунт юрлица.</p>
          <UiButton
            :size="BtnSizes.Expends"
            name="Войти или зарегистрироваться"
            :color="BtnColors.GhostLavender"
            @click="
              () => {
                authModalStore.setIsShowMobilePreLogic(false);
                authModalStore.setIsShowAuthLogic(true);
                authModalStore.setIsShowPhoneAuthModal(true);
              }
            "
          />
        </div>
      </template>
    </MobilePopupInfo>
  </div>

  <div v-if="authModalStore.isShowAuthLogic" :class="b('desktop')">
    <ModalDialog
      v-model:show="authModalStore.isShowAuthLogic"
      max-width="500px"
      :no-center-content="true"
      :custom-exit="true"
    >
      <template #content>
        <AuthLogicModal />
      </template>
    </ModalDialog>
  </div>

  <div v-if="authModalStore.isShowAuthLogic" :class="b('mobile')">
    <div :class="b('mobile-modal-wrapper')">
      <AuthLogicModal
        @change-visibility="() => authModalStore.setIsShowAuthLogic(false)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { useAuthModalStore } from '~/entities/user/auth-modal-store.ts';
import { MobilePopupInfo } from '~/features/mobile-popup-info';
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { AuthLogicModal } from '~/features/auth/auth-logic-modal';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';

const { b } = useStyle('auth-feature');

const authModalStore = useAuthModalStore();
</script>

<style scoped lang="scss">
$block: 'auth-feature';

.#{$block} {
  &__desktop {
    display: none;

    @include tablet {
      display: flex;
    }
  }

  &__mobile {
    display: flex;

    @include tablet {
      display: none;
    }
  }

  &__mobile-modal-wrapper {
    position: fixed;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    z-index: 4000000;
    padding: 0 16px;
    background-color: color('white');
  }

  &__description {
    width: 100%;
    background-color: color('white');
    color: color('text-pr');
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */

    > p {
      display: block;
      margin-bottom: 12px;
    }
  }
}
</style>
