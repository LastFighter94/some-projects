<template>
  <div :class="b()">
    <h4 :class="b('header')">Приготовьте коктейли</h4>
    <div :class="b('content')">
      <NuxtLink
        v-for="banner in catalogWidgetStore.bannerState.cocktails"
        :key="banner.id"
        :to="banner.url"
        :class="b('box')"
      >
        <BannerPicture :picture="banner" :show-tablet="false" :class="b('img')">
          <template #default="{ img }">
            <img :key="String(img)" :src="img" alt="" />
          </template>
        </BannerPicture>
        <p :class="b('name')">{{ banner.name }}</p>
        <span :class="b('icon')">></span>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';
import { BannerPicture } from '~/features/banner/picture';

const { b } = useStyle('cocktail-banner');

const catalogWidgetStore = useCatalogWidgetStore();
</script>

<style scoped lang="scss">
$block: cocktail-banner;

.#{$block} {
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  grid-column: 1 / span 2;
  background-color: color('ghost-lavender');
  gap: 14px;
  padding: 20px;

  @include over-desktop {
    padding: 20px 24px;
    align-items: flex-start;
    gap: 20px;
    margin: 20px;
    grid-column: 1 / span 3;
  }

  &__header {
    color: color('text-pr');
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 19.2px */

    @include over-desktop {
      font-size: 20px;
      line-height: 130%; /* 26px */
    }
  }

  &__box {
    border-radius: 12px;
    background-color: color('white');
    width: 100%;
    height: 50px;
    display: flex;
    gap: 16px;
    align-items: center;
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 130%; /* 18.2px */

    @include over-desktop {
      height: 70px;
      font-size: 16px;
      justify-content: space-around;
    }
  }

  &__img {
    display: flex;
    height: 100%;
  }

  &__name {
    width: 100%;
  }

  &__icon {
    display: flex;
    width: 100%;
    justify-content: end;
    padding-right: 10px;
    font-size: 20px;

    @include over-desktop {
      display: none;
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 6px;

    @include over-desktop {
      flex-direction: row;
      gap: 12px;
    }
  }
}
</style>
