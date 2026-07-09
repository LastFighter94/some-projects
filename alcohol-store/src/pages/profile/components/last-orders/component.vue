<template>
  <div :class="b()">
    <div :class="b('header')">
      <h2 :class="b('title')">Последние заказы</h2>
      <NuxtLink to="/" :class="b('see-all')">
        <p :class="b('see-all-text')">Все заказы</p>
        <SvgIcon name="arrowRight" :class="b('arrow-right')" />
      </NuxtLink>
    </div>
    <ProfileCardSlides :id="2">
      <template #content>
        <ProductCardSmall :image="CardImage">
          <template #content>
            <p :class="b('order-name')">Заказ № 2345214</p>
            <UiChip
              :class="b('chip')"
              :type="ChipTypes.AWAITING_IN_STORE"
              :status="ChipStatuses.AWAITING_IN_STORE"
            />
            <div :class="b('text-block')">
              <p :class="b('text')">Самовывоз из магазина</p>
              <p :class="b('text')">2 октября 2024</p>
            </div>
          </template>
        </ProductCardSmall>
      </template>
    </ProfileCardSlides>
  </div>
</template>

<script lang="ts" setup>
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';
import { ProfileCardSlides } from '~/pages/profile/components/card-slider';
import { ProductCardSmall } from '~/features/product-card-small';
import { UiChip, ChipTypes, ChipStatuses } from '~/shared/ui/chip';
import CardImage from '~/assets/images/champagne.png';

const { b } = useStyle('profile-last-orders');
</script>

<style lang="scss" scoped>
$block: 'profile-last-orders';

.#{$block} {
  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 20px;
    margin-bottom: 16px;

    @include small-desktop {
      margin-top: unset;
    }
  }

  &__title {
    color: color(text-pr);
    font-size: 18px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 36px;
      font-weight: 700;
      line-height: 130%;
    }
  }

  &__see-all {
    display: flex;
    align-items: center;
    gap: 4px;
    text-decoration: none;
  }

  &__see-all-text {
    display: none;

    @include small-desktop {
      display: block;
      color: color(amethyst-purple);
      font-weight: 600;
      line-height: 140%;
    }
  }

  &__arrow-right {
    color: color(amethyst-purple);
  }

  &__order-name {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;

    @include small-desktop {
      font-size: 16px;
      line-height: 140%;
    }
  }

  &__chip {
    margin-top: 4px;

    @include small-desktop {
      margin-top: 6px;
    }
  }

  &__text-block {
    margin-top: 6px;
    display: flex;
    flex-direction: column;
    gap: 4px;

    @include small-desktop {
      margin-top: 6px;
    }
  }

  &__text {
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      font-size: 14px;
    }
  }
}
</style>
