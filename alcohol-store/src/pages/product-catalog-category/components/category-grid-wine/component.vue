<template>
  <div :class="b()">
    <a href="#" :class="b('item', { 'wine-white': true })">Белое</a>
    <a href="#" :class="b('item', { 'wine-red': true })">Красное</a>
    <a href="#" :class="b('item', { 'wine-pink': true })">Розовое</a>
    <a href="#" :class="b('item', { 'wine-dry': true })">Сухое</a>
    <a href="#" :class="b('item', { 'wine-half-dry': true })">Полусухое</a>

    <a href="#" :class="b('item', { 'wine-italy': true })">Италия</a>
    <a href="#" :class="b('item', { 'wine-france': true })">Франция</a>
    <a href="#" :class="b('item', { 'wine-top-rating': true })">Топ рейтинга</a>
    <a href="#" :class="b('item', { 'wine-1000': true })">До 1 000 р</a>
    <a href="#" :class="b('item', { 'wine-3000': true })">До 3 000 р</a>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';

const { b } = useStyle('catalog-grid');
</script>

<style scoped lang="scss">
$block: 'catalog-grid';

/* Блок catalog-grid */
.#{$block} {
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(5, 1fr);
  grid-auto-rows: auto;
  max-width: 100%;
  overflow: auto;
  font-family: Manrope, serif;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE/Edge */
  margin-bottom: 24px;

  @include tablet {
    margin-bottom: 48px;
  }

  ::-webkit-scrollbar {
    display: none; /* Chrome, Safari */
  }

  > a {
    border-radius: 16px;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 130%; /* 26px */
    padding: 20px;
    color: color('dark-violet');
    text-decoration: none;
    display: flex;
    user-select: none;
    width: 142px;
    height: 84px;
    box-sizing: border-box;

    @include tablet {
      min-height: 120px;
      width: 100%;
      font-size: 18px;
      line-height: 140%; /* 25.2px */
    }
  }

  > a:hover {
    background-color: color('ice-moon');
  }

  &__item {
    background-position: right 5% bottom 0%;
    background-repeat: no-repeat;
    background-size: auto 70%;
    border-radius: 16px;
    box-sizing: border-box;
    display: flex;
    height: auto;
    min-height: 84px;
    padding: 12px 35% 12px 12px;
    text-decoration: none;
    background-color: color('glow-violet');

    &--wine-white {
      background-image: url('@/assets/images/catalog-filters/wine-white.png');
    }

    &--wine-red {
      background-image: url('@/assets/images/catalog-filters/wine-red.png');
    }

    &--wine-pink {
      background-image: url('@/assets/images/catalog-filters/wine-pink.png');
    }

    &--wine-dry {
      background-image: url('@/assets/images/catalog-filters/wine-dry.png');
    }

    &--wine-half-dry {
      background-image: url('@/assets/images/catalog-filters/wine-half-dry.png');
    }

    &--wine-italy {
      background-image: url('@/assets/images/catalog-filters/wine-italy.png');
    }

    &--wine-france {
      background-image: url('@/assets/images/catalog-filters/wine-france.png');
    }

    &--wine-top-rating {
      background-image: url('@/assets/images/catalog-filters/wine-top-rating.png');
    }

    &--wine-1000 {
      background-image: url('@/assets/images/catalog-filters/wine-1000.png');
    }

    &--wine-3000 {
      background-image: url('@/assets/images/catalog-filters/wine-3000.png');
    }
  }
}
</style>
