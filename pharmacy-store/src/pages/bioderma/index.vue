<template>
  <div :class="b()">
    <UiContainer>
      <img :class="b('banner')" :src="HeaderBanner" alt="" />
      <img
        :class="b('banner', { desktop: true })"
        :src="FirstSectionTitle"
        alt=""
      />
      <img
        :class="b('banner', { mobile: true })"
        :src="FirstSectionTitleMobile"
        alt=""
      />

      <div :class="b('categories')">
        <nuxt-link
          v-for="(category, index) in categoriesItemsFirstSection()"
          :key="index"
          :class="b('cat-link')"
          :to="category.link"
        >
          <img :class="b('cat-image')" :src="category.image" alt="" />
        </nuxt-link>
      </div>

      <div :class="b('categories')">
        <nuxt-link
          v-for="(category, index) in categoriesItemsSecondSection()"
          :key="index"
          :class="b('cat-link')"
          :to="category.link"
        >
          <img :class="b('cat-image')" :src="category.image" alt="" />
        </nuxt-link>
      </div>

      <img
        :class="b('banner', { desktop: true })"
        :src="SecondSectionTitle"
        alt=""
      />
      <img
        :class="b('banner', { mobile: true })"
        :src="SecondSectionTitleMobile"
        alt=""
      />

      <div :class="b('banners-block')">
        <NuxtLink
          :to="routerPath.search({ text: 'биодерма+сенсибио+н2о' })"
          :class="b('small-banner-link')"
        >
          <img :class="b('small-banner')" :src="Micellar" alt="" />
        </NuxtLink>
        <NuxtLink
          :to="routerPath.search({ text: 'биодерма+сенсибио+ar' })"
          :class="b('small-banner-link')"
        >
          <img :class="b('small-banner')" :src="Sensibio" alt="" />
        </NuxtLink>
      </div>

      <img :class="b('banner', { desktop: true })" :src="SwiperAll" alt="" />

      <div :class="b('swiper-block')">
        <swiper
          :class="b('swiper')"
          :breakpoints="{
            320: {
              slidesPerView: 1.6,
            },
          }"
        >
          <swiper-slide
            v-for="(slide, index) in swiperItems"
            :key="index"
            :class="b('slide')"
          >
            <img :src="slide.image" alt="" :class="b('slide-image')" />
          </swiper-slide>
        </swiper>
      </div>

      <div :class="b('banners-block')">
        <NuxtLink
          :to="routerPath.search({ text: 'биодерма+атодерм' })"
          :class="b('small-banner-link')"
        >
          <img :class="b('small-banner')" :src="Care" alt="" />
        </NuxtLink>
        <NuxtLink
          :to="routerPath.search({ text: 'биодерма+фотодерм' })"
          :class="b('small-banner-link')"
        >
          <img :class="b('small-banner')" :src="Photoderm" alt="" />
        </NuxtLink>
      </div>

      <img :class="b('banner')" :src="Finaly" alt="" />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import { useStyle } from '@/shared/lib/style';
import { UiContainer } from '@/shared/ui/blocks/container';
import HeaderBanner from '@/public/bioderma/header.png';
import FirstSectionTitle from '@/public/bioderma/first-section-title.png';
import FirstSectionTitleMobile from '@/public/bioderma/first-section-title-mobile.png';
import {
  categoriesItemsFirstSection,
  categoriesItemsSecondSection,
  swiperItems,
} from '@/pages/bioderma/model';
import SecondSectionTitle from '@/public/bioderma/second-section-title.png';
import SecondSectionTitleMobile from '@/public/bioderma/second-section-title-mobile.png';
import Micellar from '@/public/bioderma/micellar.png';
import Sensibio from '@/public/bioderma/sensibio.png';
import SwiperAll from '@/public/bioderma/swiper/all.png';
import Care from '@/public/bioderma/care.png';
import Photoderm from '@/public/bioderma/photoderm.png';
import Finaly from '@/public/bioderma/finaly.png';
import { routerPath } from '@/router';

const { b } = useStyle('bioderma');
</script>

<style scoped lang="scss">
$block: bioderma;

.#{$block} {
  &__banner {
    width: 100%;
    margin-bottom: 20px;

    &--desktop {
      display: none;

      @include tablet {
        display: block;
      }
    }

    &--mobile {
      display: block;

      @include tablet {
        display: none;
      }
    }
  }

  &__categories {
    display: flex;
    width: 100%;
    gap: 20px;
    margin-bottom: 20px;
    flex-wrap: wrap;

    @include tablet {
      flex-wrap: nowrap;
    }
  }

  &__cat-link {
    width: calc(50% - 10px);
    border: 1px solid color(grey-concrete);

    @include tablet {
      width: 25%;
    }
  }

  &__cat-image {
    width: 100%;
  }

  &__banners-block {
    display: flex;
    gap: 20px;
    width: 100%;
    margin-bottom: 20px;
    flex-direction: column;

    @include tablet {
      flex-direction: row;
    }
  }

  &__small-banner {
    width: 100%;
    height: 100%;
  }

  &__small-banner-link {
    display: block;
    width: 100%;

    @include tablet {
      width: calc(50% - 10px);
    }
  }

  &__swiper-block {
    display: block;
    margin-bottom: 20px;
    padding-left: 3%;

    @include tablet {
      display: none;
    }
  }

  &__slide-image {
    height: 240px;

    @media (min-width: 400px) {
      height: 300px;
    }

    @media (min-width: 520px) {
      height: 400px;
    }

    @media (min-width: 600px) {
      height: 450px;
    }
  }
}
</style>
