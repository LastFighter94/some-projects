<template>
  <div :class="b(true)">
    <swiper
      :modules="swiperOptions.modules"
      :slides-per-view="2"
      :space-between="swiperOptions.spaceBetween"
      :breakpoints="breakPoints(isCheckoutRecommended)[theme as THEME]"
      :navigation="navigationProps"
      :class="b('swiper', { 'checkout-recommended': isCheckoutRecommended })"
      @active-index-change="handleActiveIndexChange"
      @init="onInit"
    >
      <swiper-slide
        v-for="(slide, index) in products"
        :key="index"
        :class="b({ 'checkout-recommended-slide': isCheckoutRecommended })"
      >
        <ProductCardSmallTile
          :is-checkout-recommended="isCheckoutRecommended"
          v-bind="slide"
          :footer-secondary="false"
        />
      </swiper-slide>
    </swiper>
  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import { PropType, ref } from 'vue';
import { NavigationOptions, Swiper as SwiperClass } from 'swiper/types';
import { useRuntimeConfig } from 'nuxt/app';
import { ProductCardData, ProductCardSmallTile } from '@/features/product/card';
import { useStyle } from '@/shared/lib/style';
import { THEME } from '@/shared/lib/theme';
import { breakPoints } from './model.ts';
import 'swiper/css';
import 'swiper/css/navigation';

defineProps({
  tabId: String,
  products: {
    type: Array as PropType<ProductCardData[]>,
    default: () => [],
  },
  navigationProps: {
    type: [Object, Boolean] as PropType<
      (NavigationOptions & { id: string }) | boolean
    >,
    default: () => false,
  },
  isCheckoutRecommended: {
    type: Boolean,
    default: false,
  },
});

const {
  public: { theme },
} = useRuntimeConfig();

const swiperRef = ref<SwiperClass | null>(null);

const swiperOptions = {
  modules: [Navigation],
  slidesPerView: 'auto',
  spaceBetween: 28,
  centeredSlides: true,
};

function handleActiveIndexChange(swiper: SwiperClass) {
  emit('active-index-change', swiper);
}

const emit = defineEmits<{
  (e: 'active-index-change', swiper: SwiperClass): void;
}>();

const { b } = useStyle('products-swiper');

function onInit(swiper: SwiperClass) {
  swiperRef.value = swiper;
}

defineExpose({ swiperRef });
</script>

<style scoped lang="scss">
$block: products-swiper;

:deep(.product-card-tile--theme--366) {
  min-height: 400px !important;
  padding: 0 12px 12px 12px;

  @include small-desktop {
    min-height: 440px !important;
  }
}

:deep(.product-card-tile--theme--gz) {
  padding: 36px 10px 24px 10px;
  transition: 0.3s;

  @include tablet {
    min-height: 380px;
    padding: 36px 6px 24px 6px;
  }

  @include desktop {
    padding: 36px 16px 24px 16px;
  }

  &:nth-child(odd) {
    border-right: 1px solid color(grey-whisper);
    border-bottom: 1px solid color(grey-whisper);

    @include tablet {
      border-bottom: none;
    }
  }

  &:nth-child(even) {
    border-bottom: 1px solid color(grey-whisper);
  }

  @include hover {
    box-shadow: 0 14px 25px 0 rgba(0, 0, 0, 0.16);
    transform: scale(1.05);
  }

  :deep(.product-card-tile__line) {
    display: none;

    @include tablet {
      display: block;
    }
  }

  :deep(.swiper-slide) {
    height: 390px;

    @include small-desktop {
      height: 470px;
    }
  }

  :deep(.product-card-footer) {
    margin-top: 0;
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__swiper--checkout-recommended {
      :deep(.swiper-wrapper) {
        display: flex;
        gap: 20px;

        @include small-tablet {
          gap: 8px;
        }
      }

      :deep(.product-card-tile--theme--gz) {
        border: none;
      }

      :deep(.swiper-button-next) {
        right: 0;
        top: 42%;
        width: 32px;
        height: 32px;
      }

      :deep(.swiper-button-prev) {
        left: 0;
        top: 42%;
        width: 32px;
        height: 32px;
      }
    }

    &--checkout-recommended-slide {
      max-width: 140px;
      width: 100%;
      @include tablet {
        max-width: 183px;
      }
    }
  }
  :deep(.swiper-slide) {
    border-bottom: 1px solid color(grey-whisper);
    margin-right: 0 !important;
    height: fit-content;

    &:first-child {
      border-left: 1px solid color(grey-whisper);
    }
  }

  :deep(.swiper-button-prev) {
    background-color: color(white-light);
    border-radius: 50%;
    filter: drop-shadow(4px 0px 10px rgba(0, 0, 0, 0.1));
    width: 40px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }

  :deep(.swiper-button-next) {
    background-color: color(white-light);
    border-radius: 50%;
    filter: drop-shadow(4px 0px 10px rgba(0, 0, 0, 0.1));
    width: 40px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }

  :deep(.swiper-button-next::after) {
    font-size: 16px;
    color: color(primary);
  }

  :deep(.swiper-button-prev::after) {
    font-size: 16px;
    color: color(primary);
  }

  :deep(.swiper-button-disabled) {
    display: none;
  }

  :deep(.form-button) {
    min-width: 100%;
  }

  :deep(.product-card-image__container) {
    max-width: 100%;
  }

  :deep(.product-card-footer) {
    position: absolute;
    bottom: 16px;
    width: 100%;
  }
}
</style>
