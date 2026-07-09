<template>
  <div :class="b()">
    <div :class="b('grid-top')">
      <div :class="b('item', { wiski: true })">
        <h4>Крепкий алкоголь</h4>
        <span>1600 товаров</span>
      </div>
      <div :class="b('item', { shampane: true })">
        <h4>Шампанское и игристое</h4>
        <span>1600 товаров</span>
      </div>
      <div :class="b('item', { weekAlco: true })">
        <h4>Слабоалкогольные напитки</h4>
        <span>1600 товаров</span>
      </div>
      <div :class="b('item', { wine: true })">
        <h4>Вино</h4>
        <span>1600 товаров</span>
      </div>

      <!-- Второй ряд — остальные 5 элементов -->
      <div :class="b('item', { nonAlco: true })">
        <h4>Безалкогольные напитки</h4>
        <span>1600 товаров</span>
      </div>
    </div>

    <div :class="b('grid-bottom')">
      <div :class="b('item', { products: true })">
        <h4>Вино белое</h4>
        <span>1600 товаров</span>
      </div>
      <div :class="b('item', { dishes: true })">
        <h4>Вино красное</h4>
        <span>1600 товаров</span>
      </div>
      <div :class="b('item', { tobacco: true })">
        <h4>Игристое вино</h4>
        <span>1600 товаров</span>
      </div>
      <div :class="b('item', { stock: true })">
        <h4>Виски</h4>
        <span>1600 товаров</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('grid-catalog-main');
</script>

<style scoped lang="scss">
$block: 'grid-catalog-main';

.#{$block} {
  font-family: Manrope, serif;

  &__grid-top {
    display: grid;
    gap: 12px;
    grid-template-columns: 1fr 1fr;
    grid-auto-rows: auto;
    max-width: 100%;
    overflow: auto;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE/Edge */
    margin-bottom: 12px;

    @include tablet {
      grid-template-columns: repeat(3, 1fr);
    }

    > div:nth-child(n + 1) {
      height: 166px;

      @include tablet {
        height: 240px;
      }
    }

    > div:nth-child(1) {
      grid-column: 1 / span 2;
      width: 100%;
      height: 120px;

      @include tablet {
        width: 440px;
        height: 500px;
        grid-row: 1 / span 2; /* занять первую и вторую строку */
        grid-column: 1 / 2; /* только первый столбец */
      }
    }
  }

  &__grid-bottom {
    display: grid;
    gap: 12px;
    grid-template-columns: 1fr 1fr;
    grid-auto-rows: auto;
    max-width: 100%;
    overflow: auto;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE/Edge */

    > div {
      height: 166px;
    }

    @include tablet {
      grid-template-columns: 1fr 1fr 1fr 1fr;
    }
  }

  &__item {
    background-position: right 0 bottom -15%;
    background-repeat: no-repeat;
    background-size: auto 70%;
    border-radius: 16px;
    box-sizing: border-box;
    display: flex;
    height: auto;
    min-height: 84px;
    padding: 20px 20px 20px 20px;
    text-decoration: none;
    background-color: color('light-grey');
    flex-direction: column;

    &:hover {
      background-color: color('ice-moon'); // или конкретный цвет типа #ddd
      cursor: pointer;
    }

    > h4 {
      color: color('text-pr');
      font-size: 14px;
      font-style: normal;
      font-weight: 600;
      line-height: 140%; /* 19.6px */

      @include tablet {
        font-size: 20px;
        font-style: normal;
        line-height: 130%; /* 26px */
      }
    }

    > span {
      color: color('dark-grey');
      font-style: normal;
      letter-spacing: 0.16px;
      font-size: 14px;
      font-weight: 500;
      line-height: 140%; /* 19.6px */

      @include tablet {
        font-size: 16px;
      }
    }

    &--wiski {
      background-image: url('@/assets/images/grid-catalog-main/whiskey.png');
      background-size: auto 100%;

      @include tablet {
        background-size: auto 70%;
      }
    }

    &--shampane {
      background-image: url('@/assets/images/grid-catalog-main/shampane.png');
    }

    &--weekAlco {
      background-image: url('@/assets/images/grid-catalog-main/weekAlco.png');
    }

    &--wine {
      background-image: url('@/assets/images/grid-catalog-main/wine.png');
    }

    &--nonAlco {
      background-image: url('@/assets/images/grid-catalog-main/non-alco.png');
    }

    &--stock {
      background-image: url('@/assets/images/grid-catalog-main/stock.png');
    }

    &--products {
      background-image: url('@/assets/images/grid-catalog-main/products.png');
    }

    &--dishes {
      background-image: url('@/assets/images/grid-catalog-main/dishes.png');
    }

    &--tobacco {
      background-image: url('@/assets/images/grid-catalog-main/tobacco.png');
    }
  }
}
</style>
