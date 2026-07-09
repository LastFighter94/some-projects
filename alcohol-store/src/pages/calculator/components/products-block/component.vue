<template>
  <div v-for="item in calculatorOffersProducts" :key="item.id" :class="b()">
    <div :class="b('head')">
      <p :class="b('title')">{{ item.title }}</p>
      <p :class="b('text')">
        Общий объем — <span :class="b('bold')">{{ item.capacity }}</span>
      </p>
    </div>

    <div :class="b('products')">
      <ProductCardBlockDesktop
        v-for="(product, index) in item.offers"
        :key="product.id"
        :class="b('desktop')"
        :product="product"
        :index="index"
        :with-border="index !== item.offers.length - 1"
      />

      <ProductCardBlockMobile
        v-for="(product, index) in item.offers"
        :key="product.id"
        :class="b('mobile')"
        :product="product"
        :index="index"
        :with-border="index !== item.offers.length - 1"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ProductCardBlockDesktop } from '~/features/product-card-block/desktop';
import { ProductCardBlockMobile } from '~/features/product-card-block/mobile';
import { calculatorOffersProducts } from '~/pages/calculator/components/ready-basket/model';

import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('calculator-products-block');
</script>

<style scoped lang="scss">
$block: 'calculator-products-block';

.#{$block} {
  &__head {
    margin-top: 12px;
    padding: 16px 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    background-color: color(ghost-lavender);
    border-radius: 16px;

    @include small-desktop {
      margin-top: 20px;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      gap: unset;
    }
  }

  &__title {
    color: color(dark-violet);
    font-size: 22px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 20px;
      font-weight: 600;
      line-height: 130%;
    }
  }

  &__text,
  .#{$block}__bold {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  .#{$block}__bold {
    color: color(dark-violet);
    font-weight: 600;
    line-height: 130%;

    @include small-desktop {
      line-height: 130%;
    }
  }

  &__products {
    margin-top: 8px;
    background-color: color(white);
    padding: 0 24px;
    border-radius: 16px;
  }

  &__desktop {
    display: none;
    @include small-desktop {
      display: flex;
    }
  }

  &__mobile {
    @include small-desktop {
      display: none;
    }
  }
}
</style>
