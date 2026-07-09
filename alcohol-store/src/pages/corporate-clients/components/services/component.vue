<template>
  <div :class="b()">
    <div :class="b('item')">
      <img
        :src="CorporateClientsRestaurant"
        alt="Рестораны и магазины"
        :class="b('img')"
        draggable="false"
      />

      <p :class="b('title')">Рестораны и магазины</p>
    </div>
    <div :class="b('item')">
      <img
        :src="CorporateClientsCatering"
        alt="Кейтеринг"
        :class="b('img')"
        draggable="false"
      />

      <p :class="b('title')">Кейтеринг</p>
    </div>
    <div :class="b('item')">
      <img
        :src="CorporateClientsCorporate"
        alt="Корпоратив"
        :class="b('img')"
        draggable="false"
      />

      <p :class="b('title')">Корпоратив</p>
    </div>
    <div :class="b('item')">
      <img
        :src="CorporateClientsBuffet"
        alt="Фуршет"
        :class="b('img')"
        draggable="false"
      />

      <p :class="b('title')">Фуршет</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import CorporateClientsRestaurant from '~/assets/images/corporate-clients/services/restaurant.png';
import CorporateClientsCatering from '~/assets/images/corporate-clients/services/catering.png';
import CorporateClientsCorporate from '~/assets/images/corporate-clients/services/corporate.png';
import CorporateClientsBuffet from '~/assets/images/corporate-clients/services/buffet.png';

const { b } = useStyle('corporate-service');
</script>

<style scoped lang="scss">
$block: corporate-service;

.#{$block} {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;

  @include small-desktop {
    grid-template-columns: repeat(4, 1fr);
  }

  &__item {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    height: 200px;
    padding: 24px 16px;
    background-color: color(soft-violet);
    border-radius: 16px;
    overflow: hidden;

    @include tablet {
      padding: 32px 24px;
    }

    @include small-desktop {
      height: 240px;
    }
  }

  &__img {
    position: absolute;
    top: 0;
    right: 0;
    user-select: none;
    width: 112px;

    @include small-tablet {
      width: 130px;
    }

    @include tablet {
      width: 150px;
    }

    @include desktop {
      width: 172px;
    }
  }

  &__title {
    @include font(h4);
  }
}
</style>
