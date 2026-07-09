<template>
  <div :class="b('cards-container')">
    <div :class="b('card', { fullWidth: true })">
      <h2 :class="b('card-title')">Гевискон<sup>®</sup> Двойное Действие</h2>

      <ul :class="b('card-list')">
        <li :class="b('list-item')">
          от 7 проблем ЖКТ
          <sup :class="b('sup-number')">14</sup>
        </li>
        <li :class="b('list-item')">
          активен уже через 3 минуты
          <sup :class="b('sup-number')">15</sup>
        </li>
      </ul>

      <img
        :src="GeviskonDouble"
        alt=""
        :class="b('card-image', { geviskonDouble: true })"
      />

      <NuxtLink
        :to="routerPath.search({ text: 'Гевискон+Двойное+действие' })"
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

    <div :class="b('cards-row-container')">
      <div :class="b('card')">
        <h2 :class="b('card-title')">Гевискон<sup>®</sup></h2>

        <ul :class="b('card-list')">
          <li :class="b('list-item')">помогает бороться с изжогой</li>
          <li :class="b('list-item')">активен до 4-х часов</li>
        </ul>

        <img
          :src="Geviskon"
          alt=""
          :class="b('card-image', { geviskon: true })"
        />

        <NuxtLink
          :to="routerPath.search({ text: 'гевискон+таблетки+и+суспензии' })"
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
        <h2 :class="b('card-title')">Гевискон<sup>®</sup> Форте</h2>

        <ul :class="b('card-list')">
          <li :class="b('list-item')">
            разрешен к применению<br />
            на любом сроке беременности
          </li>
          <li :class="b('list-item')">
            действие препарата<br />
            не зависит от всасывания в кровь<sup :class="b('sup-number')">16</sup>
          </li>
          <li :class="b('list-item')">не содержит сахара</li>
        </ul>

        <img
          :src="GeviskonForte"
          alt=""
          :class="b('card-image', { geviskonForte: true })"
        />

        <NuxtLink
          :to="routerPath.search({ text: 'гевискон+форте' })"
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
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';
import { IconName, UiIcon } from '@/shared/ui/icon';
import GeviskonDouble from '@/public/nurofen/geviskon/double.png';
import GeviskonForte from '@/public/nurofen/geviskon/forte.png';
import Geviskon from '@/public/nurofen/geviskon/geviskon.png';

const { b } = useStyle('geviskon');
</script>

<style scoped lang="scss">
$block: geviskon;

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
    min-width: 100%;

    @include tablet {
      width: 100%;
      min-width: 265px;
    }

    @include desktop {
      padding: 21px 21px 14px 25px;
    }

    &--fullWidth {
      width: 100%;
      min-height: 300px;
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
    object-fit: contain;

    &--geviskon {
      position: absolute;
      width: 80%;
      height: 210px;
      left: 50%;
      transform: translateX(-50%);
      bottom: 60px;
      object-fit: contain;

      @include small-tablet {
        position: absolute;
        right: 22px;
        left: auto;
        transform: none;
        bottom: 14px;
        width: 130px;
        height: 260px;
      }

      @include small-desktop {
        width: 180px;
        height: 300px;
      }

      @include over-desktop {
        width: 210px;
        height: 360px;
      }
    }

    &--geviskonForte {
      position: absolute;
      width: 80%;
      height: 152px;
      left: 50%;
      transform: translateX(-50%);
      bottom: 60px;
      object-fit: contain;

      @include small-tablet {
        position: absolute;
        right: 22px;
        left: auto;
        transform: none;
        bottom: 14px;
        width: 160px;
        height: 250px;
      }

      @include tablet {
        width: 110px;
        height: 170px;
        bottom: 40px;
      }

      @include small-desktop {
        width: 160px;
        height: 230px;
        bottom: 14px;
      }

      @include desktop {
        width: 170px;
        height: 240px;
        bottom: 14px;
      }

      @include over-desktop {
        width: 230px;
        height: 350px;
        bottom: 14px;
      }
    }

    &--geviskonDouble {
      position: absolute;
      height: 220px;
      width: 60%;
      left: 50%;
      transform: translateX(-50%);
      bottom: 0;

      @include small-tablet {
        width: 60%;
        right: 0;
        left: auto;
        transform: none;
      }

      @include tablet {
        height: 300px;
        width: 70%;
        right: 0;
        transform: none;
        left: auto;
      }
    }
  }
}
</style>
