<template>
  <div :class="b('main-info')">
    <div>
      <div :class="b('cart-item--img-wrapper')">
        <img :src="cartItem" alt="cartItem" :class="b('cart-item--img')" />
      </div>

      <div :class="b('main-info--name-and-price')">
        <span :class="b('description')">{{ isRent ? 'Аренда' : 'Выкуп' }}</span>

        <div :class="b('device-name-wrapper')">
          <h1 :class="b('device-name')">{{ subscription.device.name }}</h1>
          <SvgIcon :name="'svgArrowRight'" />
        </div>

        <div>
          <span :class="b('text-price', { 'bold-version': true })">
            {{ getPriceString(subscription.tarif.amount, 'Р') }}
          </span>
          <span :class="b('text-price', { secondary: true })"> / месяц</span>
        </div>
      </div>
    </div>

    <div :class="b('main-info--status-and-subscription-number')">
      <UiTag
        :color="tagColorByStatus(subscription.status)"
        :text="subscription.statusText"
      />
      <span :class="b('description', { 'align-right': true })">№{{ subscription.id }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import cartItem from '@/assets/images/cart_item.png';
import { UiTag } from '~/shared/ui/tag';
import type { Subscription } from '~/entities/subscription/model';
import {
  getPriceString,
  tagColorByStatus,
} from '~/shared/lib/glob-functions.ts';

const { b } = useStyle('rent-item');

defineProps<{
  subscription: Subscription;
  isRent: boolean;
}>();
</script>

<style scoped lang="scss">
$block: 'rent-item';

.#{$block} {
  &__main-info {
    display: flex;
    justify-content: space-between;

    > div {
      display: flex;
    }

    &--name-and-price {
      display: flex;
      flex-direction: column;
    }

    &--status-and-subscription-number {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
  }

  &__cart-item {
    &--img-wrapper {
      background-color: color('bg-base');
      display: flex;
      justify-content: center;
      align-items: center;
      border-radius: 12px;
      margin-right: 12px;
      width: 55px;
      height: 55px;

      @include tablet {
        width: 75px;
        height: 75px;
      }
    }

    &--img {
      width: 44px;

      @include tablet {
        width: 64px;
      }
    }
  }

  &__device-name-wrapper {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 8px;
  }

  &__device-name {
    font-family: 'HeadingNow', sans-serif;
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: 120%; /* 28.8px */
    letter-spacing: -0.2px;
    color: color('base-color');
    display: flex;
    word-break: break-word;

    @include tablet {
      font-size: 24px;
    }
  }

  &__text-price {
    font-size: 14px;
    font-style: normal;
    line-height: 120%; /* 19.2px */
    letter-spacing: -0.24px;

    &--bold-version {
      font-weight: 600;
    }

    @include tablet {
      font-size: 16px;
    }

    &--secondary {
      color: color('base-secondary');
    }
  }

  &__description {
    &--align-right {
      text-align: right;
    }
  }
}
</style>
