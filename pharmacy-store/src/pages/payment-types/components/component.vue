<template>
  <div :class="b(true)">
    <PaymentTypesIntro />
    <div id="part1">
      <PaymentTypesOnline />
    </div>
    <div id="part2">
      <PaymentTypesSber />
    </div>
    <div id="part3">
      <PaymentTypesCash />
    </div>
    <div id="part5">
      <PaymentTypeCard />
    </div>
  </div>
</template>

<script setup lang="ts">
import { PaymentTypesCash } from '@/pages/payment-types/components/payment-cash';
import { PaymentTypesSber } from '@/pages/payment-types/components/payment-sber';
import { PaymentTypesOnline } from '@/pages/payment-types/components/payment-online';
import { PaymentTypeCard } from '@/pages/payment-types/components/payment-with-card';
import { PaymentTypesIntro } from '@/pages/payment-types/components/introduction';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('payment-types');
</script>

<style scoped lang="scss">
$block: 'payment-types';

.#{$block} {
  padding: 0 16px;
  margin-bottom: 50px;

  @include tablet {
    padding: 0;
  }
}
</style>
