<template>
  <!-- потом убрать UI container - как компонент на index переместиться -->
  <UiContainer>
    <div :class="b()">
      <NuxtLink :to="{ name: routerName.CART }" :class="b('link')">
        <BackStep :name="'Вернуться в корзину'" />
      </NuxtLink>

      <OrderRegisterHeadSection />

      <OrderRegisterSteps />

      <OrderRegisterIndividual v-if="orderRegistrationStore.isIndividual" />

      <OrderRegisterLegalEntity v-if="!orderRegistrationStore.isIndividual" />
    </div>
  </UiContainer>

  <div :class="b('desktop')">
    <ModalDialog
      v-model:show="orderRegistrationStore.isPhoneConfirmation"
      max-width="500px"
      :no-center-content="true"
    >
      <template #content>
        <PhoneConfirmationModal />
      </template>
    </ModalDialog>
  </div>

  <div v-if="orderRegistrationStore.isPhoneConfirmation" :class="b('mobile')">
    <div :class="b('mobile-modal-wrapper')">
      <PhoneConfirmationModal
        @change-visibility="
          () => orderRegistrationStore.setIsPhoneConfirmation(false)
        "
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { BackStep } from '~/features/back-step';
import { UiContainer } from '~/shared/ui/blocks/container';
import { OrderRegisterHeadSection } from '~/pages/order-registration/head-section';
import { useOrderRegistrationStore } from '~/entities/checkout/store.ts';
import { OrderRegisterIndividual } from '~/pages/order-registration/individual';
import { OrderRegisterLegalEntity } from '~/pages/order-registration/legal-entity';
import { OrderRegisterSteps } from '~/pages/order-registration/order-register-steps';
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { PhoneConfirmationModal } from '~/features/phone-confirmation-modal';
import { routerName } from '~/router';

const { b } = useStyle('order-registration');

const orderRegistrationStore = useOrderRegistrationStore();
</script>

<style scoped lang="scss">
$block: 'order-registration';

.#{$block} {
  &__link {
    text-decoration: none;
  }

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
}
</style>
