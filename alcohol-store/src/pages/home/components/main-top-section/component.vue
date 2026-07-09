<template>
  <div :class="b({ 'without-margin': withoutMargin })">
    <h2 :class="b('title', { 'with-margin': withMargin })">{{ name }}</h2>

    <div v-if="buttonText">
      <NuxtLink :to="link" :class="[b('top-right-desktop'), b('link')]">
        <UiButton
          :name="buttonText"
          :size="BtnSizes.Medium"
          :color="BtnColors.GhostLavender"
        />
      </NuxtLink>

      <NuxtLink :to="link" :class="b('link')">
        <SvgIcon :name="'arrowRight'" :class="b('top-right-mobile')" />
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { type RouteLocationRaw } from 'vue-router';
import { useStyle } from '~/shared/lib/style.ts';
import { BtnColors, BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { UiButton } from '~/shared/ui/ui-button/button';

const { b } = useStyle('main-top-section');

withDefaults(
  defineProps<{
    name: string;
    buttonText?: string;
    options?: string[];
    withoutMargin?: boolean;
    withMargin?: boolean;
    link?: RouteLocationRaw;
  }>(),
  {
    withoutMargin: false,
    buttonText: undefined,
    options: undefined,
    withMargin: false,
    link: '/',
  },
);
</script>

<style lang="scss">
$block: 'main-top-section';

.#{$block} {
  //margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 20px 0 16px 0;

  @include small-desktop {
    margin: 80px 0 16px 0;
  }

  &__title {
    font-family: Manrope, serif;
    color: color('text-pr');
    font-size: 24px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 28.8px */

    @include tablet {
      font-size: 36px;
      font-style: normal;
      font-weight: 700;
      line-height: 130%; /* 46.8px */
    }

    &--with-margin {
      margin-left: 24px;

      @include small-desktop {
        margin-left: 26px;
      }
    }
  }

  &__top-right-desktop {
    display: none;

    @include desktop {
      display: block;
    }
  }

  &__top-right-mobile {
    display: block;

    @include desktop {
      display: none;
    }
  }

  &__link {
    text-decoration: none;
  }
}

.#{$block}--without-margin {
  margin-top: 0;
}
</style>
