<template>
  <div :class="b(true)">
    <p v-if="!isDefaultTheme" :class="b('title-gz')">
      Скидки по картам партнеров
    </p>
    <p :class="b('title')">
      Заботьтесь о здоровье и красоте с умом. Добро пожаловать в мир умного
      шопинга, где каждая покупка приносит пользу и выгоду. Экономьте вместе с
      нами и нашими партнерами!
    </p>

    <div>
      <PartnersTroyka />
      <div>
        <PartnersCard
          v-for="(card, index) in partnersCardsInfo(theme as THEME)"
          :key="index"
          :card-info="card"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRuntimeConfig } from 'nuxt/app';
import { partnersCardsInfo } from '@/pages/partners/components/model';
import { PartnersCard } from '@/pages/partners/components/partners-card';
import { PartnersTroyka } from '@/pages/partners/components/partners-troyka';
import { useStyle } from '@/shared/lib/style';
import { THEME } from '@/shared/lib/theme';

const {
  public: { isDefaultTheme, theme },
} = useRuntimeConfig();

const { b } = useStyle('partners');
</script>

<style scoped lang="scss">
$block: 'partners';

.#{$block} {
  padding: 15px;
}

.#{$block}--theme--366 {
  .#{$block} {
    &__title {
      margin-bottom: 25px;
      @include fontMedH2(33.6px);
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__title-gz {
      @include fontMed34;

      font-weight: 400;
      margin: 25px 0 10px 0;
    }

    &__title {
      @include fontRegular;
      margin-bottom: 25px;
    }
  }
}
</style>
