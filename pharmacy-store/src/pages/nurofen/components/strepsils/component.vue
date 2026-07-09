<template>
  <div :class="b('cards-container')">
    <div :class="b('cards-row-container')">
      <div :class="b('card', { 'small-card': true })">
        <h2 :class="b('card-title')">Препараты 2в1</h2>

        <ul :class="b('card-list')">
          <li :class="b('list-item')">
            от боли в горле<br />и заложенности носа
            <sup :class="b('sup-number')">12</sup>
          </li>
          <li :class="b('list-item')">
            от боли в горле и с витамином С
            <sup :class="b('sup-number')">13</sup>
          </li>
        </ul>

        <img
          :src="Strepsils2in1"
          alt=""
          :class="b('card-image', { 'small-card': true, strepsils2in1: true })"
        />

        <NuxtLink
          :to="routerPath.search({ text: 'стрепсилс+препараты+2в1' })"
          :class="b('catalog-link')"
        >
          <div :class="b('catalog-btn')">К покупкам</div>
          <UiIcon
            :name="IconName.BLACK_CIRCLE_ARROW"
            type="solid"
            is-filled
            :class="b('arrow-img')"
          />
        </NuxtLink>
      </div>

      <div :class="b('card')">
        <h2 :class="b('card-title')">При первых симптомах боли в горле</h2>

        <img
          :src="StrepsilsSoft"
          alt=""
          :class="b('card-image', { 'small-card': true, strepsilsSoft: true })"
        />

        <NuxtLink
          :to="routerPath.search({ text: 'При+первых+симптомах+боли+в+горле' })"
          :class="b('catalog-link')"
        >
          <div :class="b('catalog-btn')">К покупкам</div>
          <UiIcon
            :name="IconName.BLACK_CIRCLE_ARROW"
            type="solid"
            is-filled
            :class="b('arrow-img')"
          />
        </NuxtLink>
      </div>

      <div :class="b('card')">
        <h2 :class="b('card-title')">При сильной боли в горле</h2>

        <img
          :src="StrepsilsStrong"
          alt=""
          :class="
            b('card-image', { 'small-card': true, StrepsilsStrong: true })
          "
        />

        <NuxtLink
          :to="routerPath.search({ text: 'При+сильной+боли+в+горле' })"
          :class="b('catalog-link')"
        >
          <div :class="b('catalog-btn')">К покупкам</div>
          <UiIcon
            :name="IconName.BLACK_CIRCLE_ARROW"
            type="solid"
            is-filled
            :class="b('arrow-img')"
          />
        </NuxtLink>
      </div>
    </div>

    <div :class="b('card', { fullWidth: true })">
      <h2 :class="b('card-title')">Без сахара</h2>

      <NuxtLink
        :to="
          routerPath.categoryId({
            id: isDefaultTheme
              ? 'strepsils-bez-sahara-366'
              : 'strepsils-bez-sahara',
          })
        "
        :class="b('catalog-link')"
      >
        <div :class="b('catalog-btn')">К покупкам</div>
        <UiIcon
          :name="IconName.BLACK_CIRCLE_ARROW"
          type="solid"
          is-filled
          :class="b('arrow-img')"
        />
      </NuxtLink>

      <img
        :src="StrepsilsWithoutSugar"
        alt=""
        :class="b('card-image', { StrepsilsWithoutSugar: true })"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';
import { IconName, UiIcon } from '@/shared/ui/icon';
import Strepsils2in1 from '@/public/nurofen/strepsils/2in1.png';
import StrepsilsSoft from '@/public/nurofen/strepsils/soft.png';
import StrepsilsStrong from '@/public/nurofen/strepsils/strong.png';
import StrepsilsWithoutSugar from '@/public/nurofen/strepsils/without-sugar.png';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const { b } = useStyle('strepsils');
</script>

<style scoped lang="scss">
$block: strepsils;

.#{$block} {
  &__card-title {
    @include fontSemiBold26;
    margin-bottom: 10px;

    @include over-desktop {
      @include fontBoldH1Little;
    }
  }

  &__card-list {
    list-style-type: disc;
    padding-left: 18px;

    @include small-tablet {
      padding-left: 25px;
    }
  }

  &__list-item {
    @include fontRegH4;
    line-height: 114%;

    @include over-desktop {
      @include fontH4Regular;
    }
  }

  &__sup-number {
    font-size: 12px !important;
    vertical-align: top;
    position: relative;
    top: -0.3em;
  }

  &__cards-container {
    display: flex;
    gap: 46px;
    flex-direction: column;
  }

  &__cards-row-container {
    display: flex;
    flex-direction: row;
    gap: 24px;
    flex-wrap: wrap;
  }

  &__card {
    position: relative;
    flex: 1;
    background: color('white-light');
    padding: 16px;
    border-radius: 50px;
    overflow: hidden;
    width: calc(33% - 16px);
    min-height: 400px;
    min-width: 265px;

    @include tablet {
      width: 100%;
    }

    @include desktop {
      padding: 21px 21px 14px 25px;
    }

    &--fullWidth {
      width: 100%;
      min-height: 220px;
    }
  }

  &__catalog-btn {
    height: 32px;
    width: 120px;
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

    @include desktop {
      width: 172px;
    }
  }

  &__catalog-link {
    display: flex;
    align-items: center;
    text-decoration: none;
    position: absolute;
    bottom: 14px;
    left: 25px;
    width: fit-content;

    @include hover {
      .#{$block}__catalog-btn {
        opacity: 0.6;
      }

      .#{$block}__arrow-img {
        transform: rotate(180deg);
      }
    }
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

  &__card-image {
    width: 100%;
    object-fit: contain;

    &--strepsils2in1 {
      margin-top: 20px;
    }

    &--strepsilsSoft {
      width: 90%;
      height: 200px;
    }

    &--StrepsilsStrong {
      height: 232px;
    }

    &--StrepsilsWithoutSugar {
      position: relative;
      width: 100%;
      margin-bottom: 10px;

      @include tablet {
        width: 90%;
        left: 50%;
        transform: translateX(-50%);
      }
    }
  }
}
</style>
