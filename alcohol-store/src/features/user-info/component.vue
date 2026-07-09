<template>
  <div :class="b()">
    <h1 :class="b('title')">Данные покупателя</h1>

    <p :class="b('name-surname')">Фамилия, имя и отчество</p>
    <p :class="b('full-name')">
      {{ customer.lastName }}
      {{ customer.firstName }}
      {{ customer.middleName }}
    </p>
    <p :class="b('delivery-contact')">
      Контактное лицо по вопросам доставки заказа
    </p>
    <p :class="b('email-block')">Email</p>
    <p :class="b('email')">{{ customer.email }}</p>
    <p :class="b('phone-number-block')">Номер телефона</p>
    <p :class="b('phone-number')">{{ customer.phone }}</p>
    <p :class="b('order-line')">Заказ будет привязан к номеру телефона</p>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import type { OrderCustomer } from '~/entities/orders/model/server-model.ts';

defineProps<{ customer: OrderCustomer }>();

const { b } = useStyle('user-info');
</script>

<style scoped lang="scss">
$block: 'user-info';

.#{$block} {
  &__title {
    color: color(dark-violet);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include tablet {
      font-size: 20px;
      line-height: 130%;
    }
  }

  &__delivery-contact,
  &__order-line {
    color: color(text-sc-two);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      font-size: 14px;
    }
  }

  &__name-surname,
  &__email-block,
  &__phone-number-block {
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      font-size: 14px;
    }
  }

  &__full-name,
  &__email,
  &__phone-number {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include tablet {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__name-surname {
    margin-top: 16px;
  }

  &__full-name,
  &__email,
  &__phone-number {
    margin-top: 4px;

    @include tablet {
      margin-top: 2px;
    }
  }

  &__delivery-contact,
  &__order-line {
    margin-top: 6px;
  }

  &__email-block,
  &__phone-number-block {
    margin-top: 10px;

    @include tablet {
      margin-top: 12px;
    }
  }
}
</style>
