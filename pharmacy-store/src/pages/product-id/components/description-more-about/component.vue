<template>
  <div :class="b(true)">
    {{ getMoreAboutText }}
    <span :class="b('link')" @click="goWarrantyPage">здесь</span>.
  </div>
</template>

<script setup lang="ts">
import { navigateTo, useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { routerPath } from '@/router';

const {
  public: { isGzTheme },
} = useRuntimeConfig();

const getMoreAboutText = isGzTheme
  ? 'Все товары на сайте имеют сертификат соответствия, подробнее о гарантии читайте'
  : 'Все товары на сайте 366.ru сертифицированы, полная информация о гарантиях';

const goWarrantyPage = () => {
  navigateTo(routerPath.warranty());
};

const { b } = useStyle('product-description-more-about');
</script>

<style scoped lang="scss">
$block: product-description-more-about;

.#{$block} {
  @include fontBoldRegular;
  margin-top: 40px;

  &__link {
    cursor: pointer;
    text-decoration: inherit;
  }
}

.#{$block}--theme--366 {
  @include fontBoldCapture;
  margin: 28px 16px 0;

  @include tablet {
    @include fontBoldRegular;
    margin: 40px 0;
  }

  .#{$block} {
    &__link {
      color: color(raiden-blue);
    }
  }
}

.#{$block}--theme--gz {
  @include fontMedCapture;
  margin: 28px 16px 0;

  @include tablet {
    @include fontMedRegular;
    margin: 40px 0 0 0;
  }
  .#{$block} {
    &__link {
      color: color(primary);
    }
  }
}
</style>
