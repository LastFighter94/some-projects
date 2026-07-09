<template>
  <div v-show="relatedPurchases.length" :class="b(true)">
    <h2 :class="b('title')">
      {{ $t('product.detailedPage.buyWithThisProduct') }}
    </h2>
    <ProductSwiper
      :products="relatedPurchases as ProductCardData[]"
      navigation-props
    />
    <p :class="b('desc')">
      {{ $t('product.detailedPage.usingRecommendationsTech') }}
    </p>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, useAsyncData } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import { ProductSwiper } from '@/features/product/products-swiper';
import { productApi } from '@/entities/product';
import { THEME } from '@/shared/lib/theme';
import { ProductCardData } from '@/features/product/card';

const relatedPurchases = ref<ProductCardData[]>([]);
const route = useRoute();

const {
  public: { theme },
} = useRuntimeConfig();

const { data } = await useAsyncData('getAnalogues', () =>
  productApi.getAnalogues(route.params.id, theme as THEME),
);
const serverData = data.value?.formattedData;
relatedPurchases.value = serverData?.links || [];

const { b } = useStyle('related-purchases');
</script>

<style scoped lang="scss">
$block: 'related-purchases';
.#{$block} {
  margin-bottom: 50px;

  &__title {
    margin-bottom: 10px;
    padding: 0 16px 12px;
    @include fontMedH3Little;

    @include tablet {
      @include fontMedH1Little;
    }
  }

  &__desc {
    @include fontRegular15;
    color: color('grey-nobel');
    margin-top: 10px;
    padding-left: 12px;
  }

  :deep(.product-card-tile--theme--gz) {
    height: 365px;

    @include tablet {
      height: 296px;
    }
  }

  :deep(.ui-price__price--theme--gz) {
    @include fontBoldRegular;

    @include tablet {
      @include fontBoldH4;
    }
  }

  :deep(.add-to-basket--theme--gz) {
    width: calc(100% - 20px);

    @include tablet {
      width: auto;
    }
  }
}
</style>
