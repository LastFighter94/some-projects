<template>
  <div v-if="recommendedProducts?.length" :class="b(true)">
    <h2 :class="b('title')">Рекомендуемые товары</h2>
    <ProductSwiper
      ref="swiperComponentRef"
      :class="b('swiper')"
      :products="recommendedProducts as ProductCardData[]"
      navigation-props
      is-checkout-recommended
      @active-index-change="onChangeActiveSwiperIndex"
    />
    <span :class="b('text')">Используем рекомендательные технологии</span>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { Swiper as SwiperClass } from 'swiper/types';
import { ProductSwiper } from '@/features/product/products-swiper';
import { useStyle } from '@/shared/lib/style';
import { ProductCardData } from '@/features/product/card';
import { gtmEvent } from '@/features/analytics/gtm';

const props = defineProps({
  recommendedProducts: {
    type: Array as PropType<ProductCardData[]>,
    default: () => [],
  },
});

const swiperComponentRef = ref<{ swiperRef: SwiperClass | null } | null>(null);

defineExpose({ swiperComponentRef });

function onChangeActiveSwiperIndex(swiper: SwiperClass) {
  const { activeIndex } = swiper;
  const visibleSlides = swiper.params.slidesPerView as number;
  const lastProductIndex = visibleSlides + activeIndex - 1;
  const currentProduct = props.recommendedProducts?.[lastProductIndex];

  if (currentProduct) {
    gtmEvent.impression(currentProduct);
  }
}

const { b } = useStyle('checkout-recommended-product');
</script>

<style scoped lang="scss">
$block: 'checkout-recommended-product';

.#{$block}--theme--gz {
  border-radius: 4px;
  background-color: color(grey-wild-sand);
  padding: 12px 8px;

  @include tablet {
    padding: 12px;
  }
  .#{$block} {
    &__title {
      @include fontMedRegular;
      margin-bottom: 8px;
    }

    &__swiper {
      padding-bottom: 8px;
    }

    &__text {
      @include fontSmall;
      color: color(grey-nobel);
    }
  }

  :deep(.swiper-wrapper) {
    height: fit-content;
  }

  :deep(.swiper-slide) {
    height: 260px;
  }

  :deep(.add-to-basket) {
    width: 82%;
  }
}

.#{$block}--theme--366 {
  .#{$block} {
  }
}
</style>
