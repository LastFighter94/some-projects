<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer :class="b(true)">
    <div :class="b('header')">
      <img :src="NurofenHeader" alt="" :class="b('img-block')" />
    </div>

    <div :class="b('variants')">
      <div
        v-for="(variant, index) in variants()"
        :key="index"
        :class="b('variant')"
      >
        <NuxtLink :to="variant.link">
          <div :class="b('link-variant')">
            <img :src="variant.image" alt="" :class="b('variant-image')" />
            <img
              v-if="variant.imageHover"
              :src="variant.imageHover"
              alt=""
              :class="b('variant-image-hover')"
            />
          </div>
        </NuxtLink>
      </div>
    </div>

    <section :class="b('item-section')">
      <img :src="AdultBg" alt="" :class="b('bg-image', { section: 'adult' })" />

      <div :class="b('item-info')">
        <div :class="b('item-header')">
          <h1 :class="b('title')">Нурофен® для взрослых</h1>
          <NuxtLink :to="variants()[0].link" :class="b('catalog-link')">
            <div :class="b('catalog-btn')">Перейти в каталог</div>
            <UiIcon
              :name="IconName.BLACK_CIRCLE_ARROW"
              type="solid"
              is-filled
              :class="b('arrow-img')"
            />
          </NuxtLink>
        </div>

        <div :class="b('item-containers')">
          <img
            :src="NurofenDesc"
            alt=""
            :class="b('desc-image', { screen: 'desktop' })"
          />
          <img
            :src="NurofenDescMobile"
            alt=""
            :class="b('desc-image', { screen: 'mobile' })"
          />

          <h2 :class="b('mobile-products-title')">Препараты</h2>
          <NurofenForAdults />
        </div>
      </div>
    </section>

    <section :class="b('item-section')">
      <img :src="KidsBg" alt="" :class="b('bg-image', { section: 'kids' })" />

      <div :class="b('item-info')">
        <div :class="b('item-header')">
          <h1 :class="b('title')">Нурофен<sup>®</sup> для детей</h1>
          <NuxtLink :to="variants()[1].link" :class="b('catalog-link')">
            <div :class="b('catalog-btn')">Перейти в каталог</div>
            <UiIcon
              :name="IconName.BLACK_CIRCLE_ARROW"
              type="solid"
              is-filled
              :class="b('arrow-img')"
            />
          </NuxtLink>
        </div>

        <div :class="b('item-containers')">
          <div :class="b('item-containers')">
            <img
              :src="NurofenKidsDesc"
              alt=""
              :class="b('desc-image', { screen: 'desktop' })"
            />
            <img
              :src="NurofenDescKidsMobile"
              alt=""
              :class="b('desc-image', { screen: 'mobile' })"
            />

            <NurofenForKids />
          </div>
        </div>
      </div>
    </section>

    <section :class="b('item-section')">
      <img
        :src="StrepsilsBg"
        alt=""
        :class="b('bg-image', { section: 'strepsils' })"
      />

      <div :class="b('item-info')">
        <div :class="b('item-header')">
          <h1 :class="b('title')">Стрепсилс<sup>®</sup></h1>
          <NuxtLink :to="variants()[2].link" :class="b('catalog-link')">
            <div :class="b('catalog-btn')">Перейти в каталог</div>
            <UiIcon
              :name="IconName.BLACK_CIRCLE_ARROW"
              type="solid"
              is-filled
              :class="b('arrow-img')"
            />
          </NuxtLink>
        </div>

        <div :class="b('item-containers')">
          <img
            :src="StrepsilsDesc"
            alt=""
            :class="b('desc-image', { screen: 'desktop' })"
          />
          <img
            :src="StrepsilsMobile"
            alt=""
            :class="b('desc-image', { screen: 'mobile' })"
          />

          <h2 :class="b('mobile-products-title')">Препараты</h2>
          <Strepsils />
        </div>
      </div>
    </section>

    <section :class="b('item-section')">
      <img
        :src="GeviskonBg"
        alt=""
        :class="b('bg-image', { section: 'geviskon' })"
      />

      <div :class="b('item-info')">
        <div :class="b('item-header')">
          <h1 :class="b('title')">Гевискон<sup>®</sup></h1>
          <NuxtLink :to="variants()[3].link" :class="b('catalog-link')">
            <div :class="b('catalog-btn')">Перейти в каталог</div>
            <UiIcon
              :name="IconName.BLACK_CIRCLE_ARROW"
              type="solid"
              is-filled
              :class="b('arrow-img')"
            />
          </NuxtLink>
        </div>

        <div :class="b('item-containers')">
          <img
            :src="GeviskonDesc"
            alt=""
            :class="b('desc-image', { screen: 'desktop' })"
          />
          <img
            :src="GeviskonMobile"
            alt=""
            :class="b('desc-image', { screen: 'mobile' })"
          />

          <h2 :class="b('mobile-products-title')">Препараты</h2>
          <Geviskon />
        </div>
      </div>
    </section>

    <div :class="b('rules-block')">
      <p v-for="(rule, index) in rules" :key="index" :class="b('rule')">
        <sup :class="b('rule-sup')">{{ index + 1 }}</sup> {{ rule }}
      </p>
    </div>
  </UiContainer>
</template>
<script setup lang="ts">
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import NurofenHeader from '@/public/nurofen/header.png';
import { rules, variants } from '@/pages/nurofen/model';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { NurofenForAdults } from '@/pages/nurofen/components/for-adults/index.ts';
import { NurofenForKids } from '@/pages/nurofen/components/for-kids/index.ts';
import { Strepsils } from '@/pages/nurofen/components/strepsils/index.ts';
import { Geviskon } from '@/pages/nurofen/components/geviskon/index.ts';
import NurofenDesc from '@/public/nurofen/nurofen-adults/desc.png';
import NurofenDescMobile from '@/public/nurofen/nurofen-adults/desc-m.png';
import NurofenKidsDesc from '@/public/nurofen/nurofen-kids/desc.png';
import NurofenDescKidsMobile from '@/public/nurofen/nurofen-kids/desc-m.png';
import StrepsilsDesc from '@/public/nurofen/strepsils/desc.png';
import StrepsilsMobile from '@/public/nurofen/strepsils/desc-m.png';
import GeviskonDesc from '@/public/nurofen/geviskon/desc.png';
import GeviskonMobile from '@/public/nurofen/geviskon/desc-m.png';
import AdultBg from '@/public/nurofen/nurofen-adults/bg.png';
import KidsBg from '@/public/nurofen/nurofen-kids/bg.png';
import StrepsilsBg from '@/public/nurofen/strepsils/bg.png';
import GeviskonBg from '@/public/nurofen/geviskon/bg.png';

const cityStore = useCityStore();
const breadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: 'Нурофен' },
];

const { b } = useStyle('nurofen');

useSeoMeta({
  title: 'Нурофен',
});
</script>

<style scoped lang="scss">
$block: nurofen;

.#{$block} {
  font-family: 'Jost', sans-serif;
  background: #f8f9fe;

  &__header {
    width: 100%;
  }

  &__img-block {
    width: 100%;
  }

  &__item-section {
    position: relative;
    overflow: visible;
  }

  &__bg-image {
    position: absolute;
    width: 100%;
    top: 0;
    left: 0;
    z-index: 0;
    object-fit: cover;

    &--section--adult {
      top: -50px;
    }

    &--section--kids {
      width: 50%;
    }

    &--section--geviskon {
      top: -80px;
    }
  }

  &__item-containers {
    display: grid;
    margin-bottom: 60px;
  }

  &__desc-image {
    width: 100%;
    margin: 24px 0 24px 0;
    object-fit: contain;

    &--screen--desktop {
      display: none;

      @include tablet {
        display: block;
      }
    }

    &--screen--mobile {
      display: block;
      width: 100%;
      height: auto;

      @include tablet {
        display: none;
      }
    }
  }

  &__variants {
    height: fit-content;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 6%;
  }

  &__variant {
    width: 20%;

    @include tablet {
      width: 14%;
    }
  }

  &__link-variant {
    position: relative;
    transition: 0.25s transform;

    @include hover {
      transform: scale(1.05);

      .#{$block}__variant-image {
        opacity: 0;
      }

      .#{$block}__variant-image-hover {
        opacity: 1;
      }
    }
  }

  &__variant-image {
    width: 100%;
  }

  &__variant-image-hover {
    width: 100%;
    position: absolute;
    top: 0;
    left: 0;
    opacity: 0;
  }

  &__item-info {
    position: relative;
    padding: 0 6%;
    z-index: 1;
  }

  &__item-header {
    margin-top: 60px;
    display: flex;
    align-items: flex-start;
    justify-content: flex-start;
    flex-direction: column;
    gap: 14px;

    @include tablet {
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      gap: 0;
    }
  }

  &__title {
    font-weight: 600;
    font-size: 24px;
    line-height: 25px;

    @include tablet {
      font-size: 48px;
      line-height: 48px;
    }
  }

  &__catalog-btn {
    height: 35px;
    width: 178px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid color('black-dark');
    border-radius: 28.5px;
    color: color('black-dark');
    letter-spacing: -1px;
    font-size: 18px;

    @include over-desktop {
      height: 42px;
      font-size: 20px;
    }
  }

  &__catalog-link {
    display: flex;
    align-items: center;
    text-decoration: none;

    @include hover {
      .#{$block}__catalog-btn {
        opacity: 0.6;
      }

      .#{$block}__arrow-img {
        transform: rotate(180deg);
      }
    }
  }

  &__rules-block {
    position: relative;
    margin-top: 140px;
    padding: 0 6% 50px 6%;
    z-index: 1;
  }

  &__rule {
    font-size: 15px;
  }

  &__rule-sup {
    font-size: 10px;
  }

  &__arrow-img {
    transition: 0.1s linear;
    width: 32px !important;
    height: 32px !important;

    @include over-desktop {
      height: 42px !important;
      width: 42px !important;
    }
  }

  &__mobile-products-title {
    @include fontSemiBoldH3;
    display: block;
    margin-bottom: 15px;

    @include tablet {
      display: none;
    }
  }
}

.block-container--theme--366.block-container--with-paddings.block-container--desktop {
  padding: 0;
}
</style>
