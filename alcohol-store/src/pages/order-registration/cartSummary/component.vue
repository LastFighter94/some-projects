<template>
  <div :class="b('')">
    <div :class="b('block')">
      <slot name="btn" />

      <div :class="b('before-line')">
        <div :class="b('order')">
          <span :class="b('bold-text')"> Ваш заказ </span>
          <span :class="b('secondary-text')">6 товаров</span>
        </div>

        <div :class="b('products')">
          <div :class="b('bold-text')">
            Товары (5)

            <SvgIcon name="arrowRight" :class="b('rotate-up')" />
          </div>
          <span :class="b('bold-text')">145 348 ₽ </span>
        </div>

        <div :class="b('product-list-items')">
          <div
            v-for="(productItem, index) in productItems"
            :key="index"
            :class="b('product-list-item')"
          >
            <span>{{ productItem.description }}</span>
            <span>{{ productItem.price }} ₽</span>
          </div>
        </div>

        <div :class="b('delivery-price')">
          <span :class="b('bold-text')"> Самовывоз из магазина </span>
          <span :class="b('bold-text')"> Бесплатно </span>
        </div>

        <div :class="b('products')">
          <div :class="b('bold-text')">Ввести промокод</div>
          <SvgIcon
            name="arrowRight"
            :class="b('rotate-down')"
            :width="'22px'"
            :height="'22px'"
          />
        </div>
      </div>

      <div :class="b('line')" />

      <div :class="b('total')">
        Итого
        <span>10 260 ₽</span>
      </div>
    </div>

    <UiNotification
      text="Часть товаров осталась в корзине После оформления заказа вы можете вернуться в корзину и выбрать для оставшихся товаров другой магазин."
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { UiNotification } from '~/shared/ui/ui-other/notification';
import { SvgIcon } from '~/shared/ui/svg';
// import { SvgIcon } from '~/shared/ui/svg';

// const { isDesktop } = useDevice();

const { b } = useStyle('order-register-cart-summary');

const productItems = [
  { price: 5200, description: 'Коньяк армянский Манэ 5-летний 0.5 л' },
  { price: 5200, description: 'Коньяк армянский Манэ 5-летний 0.5 л' },
  { price: 5200, description: 'Коньяк армянский Манэ 5-летний 0.5 л' },
  { price: 5200, description: 'Коньяк армянский Манэ 5-летний 0.5 л' },
];
</script>

<style lang="scss">
$block: 'order-register-cart-summary';

.#{$block} {
  display: flex;
  flex-direction: column-reverse;
  width: 343px;
  font-family: Manrope, serif;
  gap: 12px;
  margin-top: 32px;

  @include tablet {
    width: 432px;
    flex-direction: column;
    gap: 16px;
    margin-top: 0;
  }

  &__block {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    align-self: stretch;
    border-radius: 16px;
    background-color: color('light-grey');
    padding: 20px;
    gap: 16px;

    @include tablet {
      padding: 24px;
      gap: 20px;
    }
  }

  &__before-line {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
  }

  &__secondary-text {
    color: color('dark-grey');
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 22.4px */
    letter-spacing: 0.16px;
    font-size: 14px;

    @include tablet {
      font-size: 16px;
    }
  }

  &__order,
  &__products,
  &__delivery-price,
  &__promo,
  &__total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    font-style: normal;
    font-weight: 500;
    letter-spacing: 0.16px;
    font-size: 14px;
    line-height: 130%; /* 18.2px */

    @include tablet {
      line-height: 140%; /* 22.4px */
      font-size: 16px;
    }
  }

  &__product-list-items {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 10px;
  }

  &__product-list-item {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%; /* 18.2px */
    color: color('dark-grey');

    > span {
      max-width: 250px;

      @include tablet {
        max-width: none;
      }
    }
  }

  &__total {
    font-size: 22px;
    font-weight: 700;
    line-height: 120%; /* 28.8px */

    @include tablet {
      font-size: 24px;
    }
  }

  &__line {
    height: 1px;
    background-color: color('grey-line');
    width: 303px;

    @include tablet {
      width: 392px;
    }
  }

  &__bold-text {
    color: color('text-pr');
    font-weight: 600;
    line-height: 120%; /* 21.6px */
    font-size: 16px;

    @include tablet {
      line-height: 140%; /* 25.2px */
      font-size: 18px;
    }
  }

  &__rotate-up {
    transform: rotate(270deg);
  }

  &__rotate-down {
    transform: rotate(90deg);
  }
}
</style>
