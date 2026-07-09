<template>
  <div :class="b(true)">
    <p :class="b('title')">Оплата онлайн SberPay</p>
    <div>
      <p :class="b('text')">
        Обращаем ваше внимание, что оплата через систему SberPay может быть
        недоступна при наличии в заказе:
      </p>
      <ul :class="b('list')">
        <li :class="b('list-item')">спиртосодержащей продукции,</li>
        <li :class="b('list-item')">а также отдельных видов товара.</li>
      </ul>
    </div>

    <div>
      <p :class="b('pros-title')">Преимущества оплаты через SberPay</p>
      <ul :class="b('list')">
        <li :class="b('list-item')">безопасно,</li>
        <li :class="b('list-item')">отсутствие комиссий,</li>
        <li :class="b('list-item')">
          Онлайн оплата доступна только для заказов с доставкой.
        </li>
      </ul>
      <p :class="b('text')">
        Онлайн оплата доступна только для заказов с доставкой.
      </p>
      <p :class="b('text')">
        Для онлайн оплаты заказа с помощью SberPay при оформлении заказа
        выберите способ получения заказа «Доставка» и нажмите «Оформить заказ».
      </p>
      <img :src="SberImage" alt="" :class="b('image')" />
      <p :class="b('text')">
        Оплата происходит через платежный шлю ПАО СБЕРБАНК.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import SberImage from '@/public/payment-types/sber.jpg';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('payment-type-sber');
</script>

<style scoped lang="scss">
$block: 'payment-type-sber';

.#{$block} {
  @include fontCapture();

  @include small-desktop {
    @include fontRegular;
  }

  &__list {
    padding-left: 16px;
    margin-bottom: 10px;
  }

  &__list-item {
    &::marker {
      color: color(primary);
    }
  }

  &__text {
    margin-bottom: 10px;
  }

  &__image {
    max-width: 120px;
    margin-bottom: 10px;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      margin-bottom: 5px;
      @include fontMedH2;
    }

    &__pros-title {
      @include fontBoldRegular;
      margin-top: 10px;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title {
      margin-bottom: 5px;
      @include fontMedH3;
    }

    &__pros-title {
      @include fontBoldH4;
      margin-top: 10px;
    }
  }
}
</style>
