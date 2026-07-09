<template>
  <div :class="b()">
    <NuxtLink to="/" :class="b('item', { full: true })">
      <p :class="b('title')">Подарочные наборы</p>
      <img
        :src="CorporateClientsGift"
        alt="Подарочные наборы"
        :class="b('img')"
        draggable="false"
      />
    </NuxtLink>
    <NuxtLink to="/" :class="b('item')">
      <p :class="b('title')">Коллегам</p>
      <img
        :src="CorporateClientsWorkers"
        alt="Коллегам"
        :class="b('img')"
        draggable="false"
      />
    </NuxtLink>
    <NuxtLink to="/" :class="b('item')">
      <p :class="b('title')">Партнерам</p>
      <img
        :src="CorporateClientsPartners"
        alt="Партнерам"
        :class="b('img')"
        draggable="false"
      />
    </NuxtLink>
    <NuxtLink to="/" :class="b('item')">
      <p :class="b('title')">Корпоратив</p>
      <img
        :src="CorporateClientsCorporate"
        alt="Корпоратив"
        :class="b('img')"
        draggable="false"
      />
    </NuxtLink>
    <NuxtLink to="/" :class="b('item')">
      <p :class="b('title')">В офис</p>
      <img
        :src="CorporateClientsOffice"
        alt="В офис"
        :class="b('img')"
        draggable="false"
      />
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import CorporateClientsGift from '~/assets/images/corporate-clients/categories/gift.png';
import CorporateClientsPartners from '~/assets/images/corporate-clients/categories/partners.png';
import CorporateClientsWorkers from '~/assets/images/corporate-clients/categories/workers.png';
import CorporateClientsOffice from '~/assets/images/corporate-clients/categories/office.png';
import CorporateClientsCorporate from '~/assets/images/corporate-clients/categories/corporate.png';

const { b } = useStyle('corporate-categories');
</script>

<style scoped lang="scss">
$block: corporate-categories;

.#{$block} {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;

  @include small-desktop {
    grid-template-columns: repeat(5, 1fr);
  }

  &__item {
    position: relative;
    height: 140px;
    padding: 16px;
    background-color: color(soft-violet);
    border-radius: 16px;
    text-decoration: none;
    color: color(dark-violet);
    overflow: hidden;

    &:hover {
      background-color: color(ice-moon);
    }

    @include tablet {
      height: 200px;
      padding: 24px;
    }
  }

  &__item--full {
    height: 120px;
    grid-column: span 2;

    @include small-desktop {
      grid-column: span 1;
      height: 200px;
    }
  }

  &__title {
    @include font(h4);
  }

  &__img {
    position: absolute;
    bottom: 0;
    right: 0;
    height: 75px;

    @include tablet {
      height: 120px;
    }
  }
}
</style>
