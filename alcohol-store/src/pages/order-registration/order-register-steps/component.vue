<template>
  <OrderRegisterStepsDesktop :class="b('desktop')" />
  <OrderRegisterStepsMobile :class="b('mobile')" />
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { OrderRegisterStepsDesktop } from '~/pages/order-registration/order-register-steps/desktop';
import { OrderRegisterStepsMobile } from '~/pages/order-registration/order-register-steps/mobile';

const { b } = useStyle('order-register-steps');
</script>

<style scoped lang="scss">
$block: 'order-register-steps';

.#{$block} {
  &__desktop {
    display: none !important;

    @include tablet {
      display: flex !important;
    }
  }

  &__mobile {
    display: flex !important;

    @include tablet {
      display: none !important;
    }
  }
}
</style>
