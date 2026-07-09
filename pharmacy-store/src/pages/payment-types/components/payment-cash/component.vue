<template>
  <div :class="b(true)">
    <p :class="b('title')">Оплата наличными</p>

    <div>
      <p
        v-for="(text, index) in cashAndSBPPaymentDetails.cashAndQRPaymentInfo"
        :key="index"
        :class="b('text')"
      >
        {{ text }}
      </p>

      <p :class="b('qr-title')">
        Оплата через Систему Быстрых Платежей (по QR коду)
      </p>
      <p id="part4">
        Система быстрых платежей — способ оплаты, при котором оплата заказа
        производится в приложении интернет-банка, подключённого к СБП.
      </p>
    </div>
    <img :src="FastPaymentImage" alt="" />
    <div>
      <p
        v-for="(text, index) in cashAndSBPPaymentDetails.cashlessPaymentSBP"
        :key="index"
      >
        {{ text }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import FastPaymentImage from '@/public/payment-types/fast-payment.png';
import { cashAndSBPPaymentDetails } from '@/pages/payment-types/components/payment-cash/model';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('payment-type-cash');
</script>

<style scoped lang="scss">
$block: 'payment-type-cash';

.#{$block} {
  @include fontCapture();

  @include small-desktop {
    @include fontRegular;
  }

  &__text {
    margin-bottom: 10px;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      @include fontMedH2;
      margin-bottom: 5px;
    }

    &__qr-title {
      @include fontBoldRegular;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      margin-bottom: 5px;
      @include fontMedH3;
    }

    &__qr-title {
      @include fontBoldH4;
    }
  }
}
</style>
