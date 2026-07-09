<template>
  <div :class="b()">
    <div :class="b('top')">
      <img :src="PriceCompareImage" :class="b('icon')" alt="image" />
      <p :class="b('title')">У нас выгоднее, чем в этих магазинах</p>
    </div>
    <div :class="b('price-list')">
      <div v-for="item in priceList" :key="item.id" :class="b('row')">
        <div :class="b('row-left')">
          <img :src="item.image" :class="b('icons')" alt="image" />
          <p :class="b('text')">{{ item.text }}</p>
        </div>
        <div :class="b('row-right')">
          <p :class="b('price')">{{ item.price }} ₽</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import PriceCompareImage from '~/assets/images/product/price-compare/price-compare1.png';
import { priceList } from '~/pages/product-id/components/price-compare/model';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('product-price-compare');
</script>

<style scoped lang="scss">
$block: 'product-price-compare';

.#{$block} {
  margin-top: 8px;
  padding: 20px;
  border-radius: 16px;
  background: color(light-grey);

  @include tablet {
    margin-top: 16px;
  }

  &__top {
    width: 100%;
    padding-bottom: 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    border-bottom: 1px solid color(grey-line);
  }

  &__icon {
    max-width: 34px;
    max-height: 34px;
  }

  &__icons {
    max-width: 24px;
    max-height: 24px;
  }

  &__title {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }

  &__price-list {
    margin-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    &-left {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
  }

  &__text {
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    transition: color 0.2s;

    @include hover {
      color: color(bluebell);
    }
  }

  &__price {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;
  }
}
</style>
