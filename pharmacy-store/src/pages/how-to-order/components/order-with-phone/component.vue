<template>
  <div :class="b(true)">
    <div :class="b('title')">Как оформить заказ по телефону?</div>
    <div :class="b('contacts')">
      <div :class="b('contacts-details')">
        <p :class="b('phone')">+7 (495) 797-63-36</p>
        <p>(Москва и Московская область)</p>
      </div>
      <div :class="b('contacts-details')">
        <p :class="b('phone')">+7 (812) 449-63-36</p>
        <p>(Санкт-Петербург и Ленинградская область)</p>
      </div>
      <p :class="b('notification')">
        Заказы по телефону принимаются ежедневно и круглосуточно.
      </p>
    </div>
    <div>
      <ol :class="b('steps-list')">
        <li v-for="(step, index) in orderWithPhoneSteps" :key="index">
          {{ step }}
        </li>
      </ol>
    </div>
  </div>
</template>

<script setup lang="ts">
import { orderWithPhoneSteps } from '@/pages/how-to-order/components/order-with-phone/model';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('order-with-phone');
</script>

<style scoped lang="scss">
$block: 'order-with-phone';

.#{$block} {
}

.#{$block}--theme--gz {
  .#{$block} {
  }
}

.#{$block}--theme--366 {
  display: flex;
  flex-direction: column;
  gap: 25px;
  margin-bottom: 30px;
  .#{$block} {
    &__title {
      @include fontMedH2(1.2);
    }

    &__contacts {
      @include fontCapture();
    }

    &__phone {
      color: color(primary);
      @include fontBoldCapture;
    }

    &__contacts-details {
      @include small-tablet {
        display: flex;
        align-items: center;
      }
    }

    &__notification {
      color: color(secondary);
    }

    &__steps-list {
      padding-left: 16px;
      @include fontCapture();

      @include tablet {
        @include fontRegular;
      }
    }
  }
}
</style>
