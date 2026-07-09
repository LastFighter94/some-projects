<template>
  <div :class="b('cards-container')">
    <div :class="b('cards-column-container')">
      <div :class="b('card', { 'small-card': true })">
        <h2 :class="b('card-title')">Нурофен<sup>®</sup> Экспресс</h2>

        <ul :class="b('card-list')">
          <li :class="b('list-item')">
            активен уже через 10 минут<sup :class="b('sup-number')">1</sup>
          </li>
          <li :class="b('list-item')">
            следующий прием<br />
            через 8 часов<sup :class="b('sup-number')">2</sup>
          </li>
        </ul>

        <NuxtLink
          :to="routerPath.categoryId({ id: 'nurofen-express' })"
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
          :src="NurofenExpress"
          alt=""
          :class="b('card-image', { 'small-card': true })"
        />
      </div>

      <div :class="b('card', { 'small-card': true })">
        <h2 :class="b('card-title')">Нурофен<sup>®</sup></h2>

        <ul :class="b('card-list')">
          <li :class="b('list-item')">
            направленное действие<br />
            против различных<br />
            видов боли<sup :class="b('sup-number')">3</sup>
          </li>
        </ul>

        <NuxtLink
          :to="routerPath.categoryId({ id: (isDefaultTheme ? 'tm-nurofen-366' : 'tm-nurofen') })"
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
          :src="Nurofen"
          alt=""
          :class="b('card-image', { 'small-card': true })"
        />
      </div>
    </div>

    <div :class="b('card')">
      <h2 :class="b('card-title')">Нурофен<sup>®</sup> Экспресс Форте</h2>

      <ul :class="b('card-list')">
        <li :class="b('list-item')">
          сила двойной дозы активного вещества
          <sup :class="b('sup-number')">4</sup>
        </li>
        <li :class="b('list-item')">
          быстрее<sup :class="b('sup-number')">5</sup>, чем обычные таблетки
          <sup :class="b('sup-number')">6</sup>
        </li>
      </ul>

      <NuxtLink
        :to="routerPath.categoryId({ id: 'nurofen-express-forte' })"
        :class="b('catalog-link', { 'big-card': true })"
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
        :src="NurofenExpressForte"
        alt=""
        :class="b('card-image', { 'big-card': true })"
      />
    </div>
  </div>
</template>
<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { routerPath } from '@/router';
import { IconName, UiIcon } from '@/shared/ui/icon';
import NurofenExpress from '@/public/nurofen/nurofen-adults/express.png';
import NurofenExpressForte from '@/public/nurofen/nurofen-adults/express-forte.png';
import Nurofen from '@/public/nurofen/nurofen-adults/nurofen.png';
import { useStyle } from '@/shared/lib/style';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const { b } = useStyle('nurofen-for-adults');
</script>

<style scoped lang="scss">
$block: nurofen-for-adults;

.#{$block} {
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

  &__arrow-img {
    transition: 0.1s linear;
    width: 32px !important;
    height: 32px !important;

    @include over-desktop {
      height: 42px !important;
      width: 42px !important;
    }
  }

  &__card {
    position: relative;
    flex: 1;
    background: color('white-light');
    padding: 16px;
    border-radius: 50px;
    overflow: hidden;
    min-width: 320px;
    min-height: 435px;

    &--small-card {
      min-height: 215px;
      min-width: 320px;

      @include over-desktop {
        min-height: 270px;
      }
    }

    @include desktop {
      padding: 21px 21px 14px 25px;
    }
  }

  &__cards-container {
    display: flex;
    gap: 46px;
    flex-direction: column;

    @include small-desktop {
      flex-direction: row;
    }
  }

  &__cards-column-container {
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 24px;

    &:first-child {
      flex: 1.1;
    }
  }

  &__card-image {
    position: absolute;
    width: 120px;
    height: 60px;
    object-fit: contain;
    right: 22px;
    bottom: 14px;

    &--big-card {
      width: 100%;
      height: 140px;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
    }

    @include small-tablet {
      width: 160px;
      height: 100px;

      &--big-card {
        width: 100%;
        height: 180px;
      }
    }

    @include tablet {
      width: 240px;
      height: 150px;

      &--big-card {
        width: 100%;
        height: 180px;
      }
    }

    @include small-desktop {
      width: 160px;
      height: 100px;

      &--big-card {
        width: 100%;
        height: 180px;
      }
    }

    @include over-desktop {
      width: 270px;
      height: 136px;

      &--big-card {
        width: 100%;
        height: 280px;
        bottom: 40px;
      }
    }
  }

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

    &--big-card {
      position: relative;
      bottom: auto;
      left: auto;
      margin-top: 30px;
    }
  }
}
</style>
