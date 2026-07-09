<template>
  <div :class="b('symptoms')">
    <div
      v-for="(symptom, index) in symptoms"
      :key="index"
      :class="b('symptom-container')"
      @click="
        navigateTo(
          routerPath.categoryId({
            id: isDefaultTheme ? 'nurofen-detskiy-366' : 'nurofen-detskiy',
          }),
        )
      "
    >
      <img :src="symptom.image" alt="" :class="b('symptom-image')" />
      <p :class="b('symptom-name')">{{ symptom.name }}</p>

      <div
        v-if="index !== symptoms.length - 1"
        :class="b('separator', { third: index === 2 })"
      />
    </div>
  </div>

  <h2 :class="b('mobile-products-title')">Препараты</h2>

  <div :class="b('cards-container')">
    <div :class="b('card')">
      <h2 :class="b('card-title')">Нурофен<sup>®</sup> для детей</h2>

      <ul :class="b('card-bold-list')">
        <li :class="b('bold-list-item')">- суспензия клубничная</li>
        <li :class="b('bold-list-item')">- суспензия апельсиновая</li>
      </ul>

      <ul :class="b('card-list')">
        <li :class="b('list-item')">
          тройное действие: против жара, боли и воспаления
          <sup :class="b('sup-number')">7</sup>
        </li>
        <li :class="b('list-item')">
          активен через 15 минут<sup :class="b('sup-number')">8</sup> и до 8
          часов
          <sup :class="b('sup-number')">9</sup>
        </li>
        <li :class="b('list-item')">
          не содержит сахар, искусственные красители, парабены
        </li>
      </ul>

      <NuxtLink
        :to="
          routerPath.categoryId({
            id: isDefaultTheme ? 'nurofen-detskiy-366' : 'nurofen-detskiy',
          })
        "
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
        :src="NurofenForKids"
        alt=""
        :class="b('card-image', { 'big-card': true })"
      />
    </div>

    <div :class="b('cards-column-container')">
      <div :class="b('card')">
        <h2 :class="b('card-title')">Нурофен<sup>®</sup> 6+</h2>

        <ul :class="b('card-list')">
          <li :class="b('list-item')">
            для детей с 6 лет при различных видах боли
            <sup :class="b('sup-number')">10</sup>
          </li>
        </ul>

        <img :src="NurofenForKids6" alt="" :class="b('card-image')" />

        <NuxtLink
          :to="routerPath.search({ text: 'Нурофен+с+6+лет' })"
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
        <h2 :class="b('card-title')">Нурофен<sup>®</sup> 12+</h2>

        <ul :class="b('card-list')">
          <li :class="b('list-item')">
            для подростков с 12 лет при различных видах боли
            <sup :class="b('sup-number')">11</sup>
          </li>
        </ul>

        <img :src="NurofenForKids12" alt="" :class="b('card-image')" />

        <NuxtLink
          :to="routerPath.search({ text: 'нурофен+таблетки+с+12+лет' })"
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
import { navigateTo, useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { symptoms } from '@/pages/nurofen/components/for-kids/model';
import { routerPath } from '@/router';
import { IconName, UiIcon } from '@/shared/ui/icon';
import NurofenForKids from '@/public/nurofen/nurofen-kids/kids.png';
import NurofenForKids6 from '@/public/nurofen/nurofen-kids/6+.png';
import NurofenForKids12 from '@/public/nurofen/nurofen-kids/12+.png';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const { b } = useStyle('nurofen-for-kids');
</script>

<style scoped lang="scss">
$block: nurofen-for-kids;

.#{$block} {
  &__symptoms {
    position: relative;
    width: 100%;
    display: flex;
    margin: 15px 0 20px 0;
    flex-wrap: wrap;
    justify-content: center;
    min-width: 313px;

    @include tablet {
      margin-top: 40px;
    }
  }

  &__symptom-container {
    position: relative;
    width: 33%;
    display: flex;
    align-items: center;
    flex-direction: column;
    margin-bottom: 15px;

    @include hover {
      cursor: pointer;
      opacity: 0.7;
    }

    @include tablet {
      width: 20%;
    }
  }

  &__symptom-image {
    width: 40%;
    height: 80px;
    object-fit: contain;
    margin-bottom: 14px;
  }

  &__symptom-name {
    @include fontRegH4;
    line-height: 22px;
    padding: 0 20px;
    text-align: center;
  }

  &__separator {
    position: absolute;
    right: 0;
    top: 0;
    width: 1px;
    height: 92px;
    background: #cecdcd;

    &--third {
      display: none;

      @include tablet {
        display: block;
      }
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

  &__card {
    position: relative;
    flex: 1;
    background: color('white-light');
    padding: 16px;
    border-radius: 50px;
    overflow: hidden;
    min-width: 320px;
    min-height: 440px;

    @include small-desktop {
      min-height: 300px;
    }

    &--small-card {
      min-height: 215px;
      min-width: 320px;

      @include over-desktop {
        min-height: 300px;
      }
    }

    @include desktop {
      padding: 21px 21px 14px 25px;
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

  &__card-image {
    position: relative;
    width: 285px;
    height: 270px;
    object-fit: contain;
    left: 50%;
    transform: translate(-50%);

    &--big-card {
      position: relative;
      margin-top: 10px;
      width: 100%;
      height: 140px;
      left: 50%;
      transform: translateX(-50%);
    }

    @include small-tablet {
      width: 340px;
      height: 295px;

      &--big-card {
        position: absolute;
        right: 0;
        width: 60%;
        transform: none;
        left: auto;
        height: 170px;
        bottom: 20px;
      }
    }

    @include tablet {
      width: 340px;
      height: 295px;

      &--big-card {
        position: absolute;
        bottom: 20px;
        width: 100%;
        height: 172px;
      }
    }

    @include small-desktop {
      width: 240px;
      height: 140px;

      &--big-card {
        position: absolute;
        bottom: 20px;
        width: 100%;
        height: 240px;
      }
    }

    @include over-desktop {
      width: 270px;
      height: 140px;

      &--big-card {
        position: absolute;
        width: 100%;
        height: 280px;
        bottom: 40px;
      }
    }
  }

  &__sup-number {
    font-size: 12px !important;
    vertical-align: top;
    position: relative;
    top: -0.3em;
  }

  &__card-bold-list {
    list-style-type: none;
    padding-left: 5px;
    font-weight: 700;
    margin-bottom: 10px;
  }
}
</style>
