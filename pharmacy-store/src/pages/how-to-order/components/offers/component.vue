<template>
  <div :class="b(true)">
    <div :class="b('title')">{{ getTitle }}</div>
    <div :class="b('offers-list')">
      <HowToOrderOfferItem
        v-for="(offer, index) in getOffers"
        :key="index"
        :offer="offer"
      />
    </div>
    <div v-if="!isDefaultTheme" :class="b('action')">
      <FormButton :block="true" :size="ButtonSize.LARGE">
        <NuxtLink
          :class="b('link')"
          :to="routerPath.search({ discount: 'Акция' })"
        >
          Начать бронирование
        </NuxtLink>
      </FormButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { ButtonSize, FormButton } from '@/shared/ui/form/button';
import {
  howToOrderOffers,
  howToOrderOffersGz,
} from '@/pages/how-to-order/components/offers/model';
import { HowToOrderOfferItem } from '@/pages/how-to-order/components/offers/offer-item';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

const getTitle = computed(() => {
  return isDefaultTheme
    ? 'Почему 366.ru? Цены, удобство, ассортимент!'
    : 'Почему gorzdrav.org?';
});

const getOffers = computed(() => {
  return isDefaultTheme ? howToOrderOffers : howToOrderOffersGz;
});

const { b } = useStyle('offers');
</script>

<style scoped lang="scss">
$block: 'offers';

.#{$block} {
  display: flex;
  flex-direction: column;
  margin-bottom: 30px;

  &__offers-list {
    display: flex;
    flex-direction: column;
  }
}

.#{$block}--theme--gz {
  order: 2;
  .#{$block} {
    &__title {
      margin-bottom: 40px;
      @include fontH4;

      @include small-desktop {
        @include fontMedH3;
      }
    }

    &__offers-list {
      margin-bottom: 50px;
      gap: 37px;

      @include tablet {
        display: grid;
        grid-template-columns: 1fr 1fr;
      }

      @include desktop {
        grid-template-columns: 1fr 1fr 1fr;
      }
    }

    &__action {
      max-width: 220px;
      width: 100%;
    }
    &__link {
      text-decoration: none;
      color: color(white-lite);
    }
  }
}

.#{$block}--theme--366 {
  order: 1;
  .#{$block} {
    &__title {
      @include fontMedH2(1.2);
      margin-bottom: 25px;
    }

    &__offers-list {
      gap: 22px;

      @include tablet {
        flex-direction: row;
        flex-wrap: wrap;
        gap: 30px;
      }
    }
  }
}
</style>
