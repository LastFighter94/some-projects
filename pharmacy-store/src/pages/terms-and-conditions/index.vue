<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer>
    <div :class="b(true)">
      <p :class="b('title')">Сервисные условия</p>

      <ul :class="b('list')">
        <li v-if="isDefaultTheme" :class="b('list-item')">
          <a :href="Oferta366Pdf" :class="b('link')"> Оферта </a>
        </li>

        <li v-else :class="b('list-item')">
          <NuxtLink :class="b('link')" :to="routerPath.ofertaPage()">
            Оферта
          </NuxtLink>
        </li>

        <li :class="b('list-item')">
          <NuxtLink :class="b('link')" :to="routerPath.privacyPolicy()">
            Политика обработки и защиты персональных данных
          </NuxtLink>
        </li>
        <li :class="b('list-item')">
          <NuxtLink :class="b('link')" :to="routerPath.delivery()">
            {{ getDeliveryText }}
          </NuxtLink>
        </li>
        <li v-if="isDefaultTheme" :class="b('list-item')">
          <NuxtLink :class="b('link')" :to="routerPath.pravilaProgrammy()">
            Правила программы лояльности
          </NuxtLink>
        </li>

        <li v-else :class="b('list-item')">
          <a :href="Oferta366Pdf" :class="b('link')">
            Правила программы лояльности
          </a>
        </li>
      </ul>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { useRequestURL, useRuntimeConfig, useSeoMeta } from 'nuxt/app';
import Oferta366Pdf from '@/public/terms-and-conditions/111.pdf';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { useCityStore } from '@/entities/city';
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';
import { seoConfig } from '@/shared/config';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const cityStore = useCityStore();
const pageUrl = useRequestURL();
const breadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: 'Сервисные условия' },
];

const getDeliveryText = isDefaultTheme ? 'Доставка' : 'Общие правила Доставки';

useSeoMeta(seoConfig.termsandconditionsPage(pageUrl));

const { b } = useStyle('program-rules');
</script>

<style scoped lang="scss">
$block: 'program-rules';

.#{$block} {
  padding: 0 16px;

  @include tablet {
    padding: 0;
  }

  &__list {
    color: color(primary);
    padding-left: 0;
    font-size: x-large;
    line-height: 26px;
    margin-bottom: 10px;
  }

  &__list-item {
    list-style: none;
    display: flex;
    align-items: center;
    gap: 10px;
    line-height: 24px;

    @include desktop {
      height: 27px;
    }

    &::before {
      display: inline-flex;
      min-width: 5px;
      min-height: 5px;
      border-radius: 50%;
      background: color(primary);
      content: '';
      margin-top: 6px;
    }
  }

  &__link {
    text-decoration: none;
    color: color(primary);

    @include hover {
      color: color(secondary);
    }
  }
}

.#{$block}--theme--gz {
  margin-bottom: 65px;
  @include small-desktop {
    border: 1px solid color(grey-concrete);
    padding: 20px 24px;
  }

  .#{$block} {
    &__title {
      @include fontMedH3Little;
      margin-bottom: 20px;

      @include tablet {
        margin-bottom: 33px;
        @include fontMedH2;
      }

      @include desktop {
        @include fontMed34;
        line-height: normal;
      }
    }
  }
}

.#{$block}--theme--366 {
  margin-bottom: 50px;

  .#{$block} {
    &__title {
      @include fontH2;
      margin-bottom: 59px;
    }
  }
}
</style>
