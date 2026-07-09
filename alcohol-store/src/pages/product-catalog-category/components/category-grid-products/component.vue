<template>
  <div :class="b()">
    <div
      :class="b('category-block')"
      @click="
        () => {
          catalogFiltersStore.setMobilePopupOptionsName('Все разделы');
          catalogFiltersStore.setMobilePopupOptions(categoryOptions);
          catalogFiltersStore.setIsShowMobilePopupOptions(true);
        }
      "
    >
      <span><SvgIcon name="menuLadder" /> Категории</span>
      <SvgIcon name="arrowRight" />
    </div>

    <div :class="b('products-grid')">
      <div :class="b('item', { 'products-1': true })">
        Чай и кофе<span>12 товаров</span>
      </div>
      <div :class="b('item', { 'products-2': true })">
        Сиропы<span>12 товаров</span>
      </div>
      <div :class="b('item', { 'products-3': true })">
        Снеки<span>12 товаров</span>
      </div>
      <div :class="b('item', { 'products-4': true })">
        Сладости<span>12 товаров</span>
      </div>

      <div :class="b('item', { 'products-5': true })">
        Соусы и консерванты<span>12 товаров</span>
      </div>
      <div :class="b('item', { 'products-6': true })">
        Бакалея<span>12 товаров</span>
      </div>
      <div :class="b('item', { 'products-7': true })">
        Мясные изделия<span>12 товаров</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { categoryOptions } from '~/pages/product-catalog-category/models.ts';
import { useCatalogFiltersStore } from '~/entities/catalog/store.ts';

const catalogFiltersStore = useCatalogFiltersStore();

const { b } = useStyle('catalog-products');
</script>

<style scoped lang="scss">
$block: 'catalog-products';

/* Блок catalog-grid */
.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 16px;

  &__category-block {
    display: flex;
    padding: 12px 16px;
    justify-content: space-between;
    align-items: center;
    align-self: stretch;
    border-radius: 16px;
    background: color('ghost-lavender');

    > span {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
    }

    @include tablet {
      display: none;
    }
  }

  &__products-grid {
    display: grid;
    gap: 12px;
    grid-template-columns: repeat(2, 1fr);
    grid-auto-rows: auto;
    max-width: 100%;
    overflow: auto;
    font-family: Manrope, serif;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* IE/Edge */

    @include tablet {
      grid-template-columns: repeat(4, 1fr);
    }

    ::-webkit-scrollbar {
      display: none; /* Chrome, Safari */
    }

    > div {
      border-radius: 16px;
      font-size: 14px;
      font-style: normal;
      font-weight: 600;
      line-height: 140%; /* 19.6px */
      padding: 20px;
      color: color('dark-violet');
      text-decoration: none;
      display: flex;
      user-select: none;
      box-sizing: border-box;
      flex-direction: column;
      height: 140px;

      @include tablet {
        font-size: 18px;
        font-style: normal;
        font-weight: 600;
        line-height: 130%; /* 26px */
        min-height: 180px;
        width: 100%;
      }

      > span {
        font-size: 14px;
        font-style: normal;
        font-weight: 500;
        line-height: 140%; /* 19.6px */
        color: color('dark-grey');
        letter-spacing: 0.16px;

        @include tablet {
          font-size: 16px;
          font-style: normal;
          font-weight: 500;
          line-height: 140%; /* 22.4px */
        }
      }
    }

    > div:first-child {
      grid-column: 1 / span 2;
      width: 100%;

      @include tablet {
        grid-column: auto;
      }
    }

    > div:hover {
      background-color: color('ice-moon');
    }
  }

  &__item {
    background-position: right 5% bottom 0%;
    background-repeat: no-repeat;
    background-size: auto 60%;
    border-radius: 16px;
    box-sizing: border-box;
    display: flex;
    height: auto;
    min-height: 84px;
    padding: 20px;
    text-decoration: none;
    background-color: color('glow-violet');

    &--products-1 {
      background-image: url('@/assets/images/categories/products1.png');
    }

    &--products-2 {
      background-image: url('@/assets/images/categories/products2.png');
    }

    &--products-3 {
      background-image: url('@/assets/images/categories/products3.png');
    }

    &--products-4 {
      background-image: url('@/assets/images/categories/products4.png');
    }

    &--products-5 {
      background-image: url('@/assets/images/categories/products5.png');
    }

    &--products-6 {
      background-image: url('@/assets/images/categories/products6.png');
    }

    &--products-7 {
      background-image: url('@/assets/images/categories/products7.png');
    }
  }
}
</style>
