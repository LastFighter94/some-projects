<template>
  <div :class="b(true)">
    <p :class="b('text')">
      {{ $t('checkout.loginDescription') }}
    </p>
    <div :class="b('action')">
      <FormButton :block="true" :size="ButtonSize.LARGE" @click="signIn">
        {{ $t('checkout.login') }}
      </FormButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ButtonSize, FormButton } from '@/shared/ui/form/button';
import { useStyle } from '@/shared/lib/style';
import { useCheckoutStore } from '@/entities/checkout/store';

const checkoutStore = useCheckoutStore();

function signIn() {
  checkoutStore.changeSignInModal(true);
}

const { b } = useStyle('login-deliver');
</script>

<style scoped lang="scss">
$block: 'login-deliver';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
  background: #ecf4fa;
  padding: 16px;
  border-radius: 8px;

  @include tablet {
    margin: 0;
  }

  &__action {
    max-width: 372px;
    width: 100%;
  }

  &__text {
    @include fontRegular;
    letter-spacing: 0.5px;
    text-align: center;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
