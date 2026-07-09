<template>
  <div :class="b(true)">
    <div id="bundle" :class="b('content')">
      <h4 :class="b('subtitle')">
        {{ $t('product.bundleTitle') }}
      </h4>

      <div :class="b('slider')">
        <div class="swiper-button-prev" />

        <swiper
          :modules="modules"
          :space-between="8"
          :class="b('swiper-wrp', { initialize: !initializedSwiper })"
          :breakpoints="{
            320: {
              slidesPerView: 1,
            },
            400: {
              slidesPerView: 1.2,
            },
            768: {
              slidesPerView: 2.4,
            },
            1024: {
              slidesPerView: 3.4,
            },
            1400: {
              slidesPerView: 4.4,
            },
          }"
          :navigation="navigationProps"
          @init="onInitSwiper"
        >
          <swiper-slide
            v-for="({ product, count }, index) in bundleProducts"
            :key="index"
            :class="
              b('slide', {
                'is-active': activeIndex === index,
              })
            "
            @click="activeIndex = index"
          >
            <MediaImage
              :file="product.gallery[0]"
              :class="b('product-slider-image')"
            />
            <div :class="b('product-slider-title')">{{ product.title }}</div>
            <div :class="b('product-slider-count')">{{ count }} шт.</div>
          </swiper-slide>
        </swiper>

        <div class="swiper-button-next" />
      </div>

      <ProductFirstSection
        :id="activeProduct.id"
        :ext-id="activeProduct.extId"
        :title="activeProduct.title"
        :url="activeProduct.url"
        :bonuses="activeProduct.bonuses"
        :recipe-chip="activeProduct.recipeChip"
        :slides="activeProduct.gallery"
        :options="activeProduct.productOptions"
        :attributes="activeProduct.attributes"
        :product-article="activeProduct.code"
        bundle-view
        :class="b('product-card')"
      />
    </div>

    <NuxtLazyHydrate when-visible>
      <DescriptionSection
        :data="activeProduct.attributes"
        :info="activeProduct.description"
        :certificates="activeProduct.certificates"
        :useful-info="activeProduct.usefulInfo"
        :active-ingredient="activeProduct.activeIngredient"
        :osp-breadcrumb="activeProduct.ospBreadcrumb"
        :short-title="activeProduct.shortTitle"
        :seo-facets="activeProduct.seoFacets"
        :barcodes="activeProduct.barcodes"
        without-tabs
      />
    </NuxtLazyHydrate>
  </div>
</template>

<script setup lang="ts">
import { PropType, onMounted, reactive, ref } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { NavigationOptions, Swiper as SwiperClass } from 'swiper/types';
import { Navigation } from 'swiper/modules';
import { useStyle } from '@/shared/lib/style';
import { BundleProductsDto } from '@/entities/product';
import { MediaImage } from '@/features/media/image';
import { ProductFirstSection } from '@/pages/product-id/components/first-section';
import { DescriptionSection } from '@/pages/product-id/components/description-section';

const props = defineProps({
  bundleProducts: {
    type: Array as PropType<BundleProductsDto[]>,
    default: () => [],
  },
});

const modules = [Navigation];

const initializedSwiper = ref(false);
const swiperRef = ref<SwiperClass | null>(null);
const navigationProps = reactive<NavigationOptions>({
  nextEl: '.swiper-button-next',
  prevEl: '.swiper-button-prev',
});

const activeIndex = ref(0);

const activeProduct = computed(() => {
  return props.bundleProducts[activeIndex.value].product;
});

onMounted(() => {
  initializedSwiper.value = true;
});

function onInitSwiper(swiper: SwiperClass) {
  swiperRef.value = swiper;
}

const { b } = useStyle('bundle-page-products');
</script>

<style scoped lang="scss">
$block: 'bundle-page-products';

.#{$block} {
  &__subtitle {
    font-size: 20px;
    font-weight: 500;
    line-height: 28px;
    margin-bottom: 16px;

    @include small-desktop {
      font-size: 34px;
      font-weight: 700;
      line-height: 48px;
    }
  }

  &__content {
    padding: 0 8px;
  }

  &__slider {
    position: relative;
    margin-bottom: 24px;
  }

  &__content {
    position: relative;
    height: fit-content;
    padding-bottom: 20px;
  }

  &__slide {
    width: 364px;
    padding: 8px;
    background-color: color(alabaster);
    border: 1px solid color(grey-concrete);
    border-radius: 4px;
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
  }

  &__product-slider-image {
    width: 54px;
    height: 54px;
  }

  &__product-slider-title {
    font-size: 14px;
  }

  &__product-slider-count {
    @include fontCapture;
    line-height: 20px;
    white-space: nowrap;
    color: color('grey-dim');
  }

  &__product-card {
    margin-bottom: 24px;
  }

  &__product-slider {
    margin-bottom: 24px;
  }

  :deep(.swiper-button-prev) {
    background-color: #fff;
    border-radius: 50%;
    width: 32px;
    height: 32px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    top: 50%;
    left: 5px;
    transform: translate(0%, 20%);
    filter: drop-shadow(4px 0 10px rgba(0, 0, 0, 0.1));
  }

  :deep(.swiper-button-next) {
    background-color: #fff;
    border-radius: 50%;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    width: 32px;
    height: 32px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    top: 50%;
    right: 5px;
    transform: translate(0%, 20%);
    filter: drop-shadow(4px 0 10px rgba(0, 0, 0, 0.1));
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
}

.#{$block}--theme--366 {
  @include small-tablet {
    padding: 24px 16px;
  }
  @include small-desktop {
    padding: 40px;
    border-radius: 16px;
    background: color(white-light);
  }

  :deep(.product-description) {
    padding: 0;
  }

  .#{$block} {
    &__slide {
      &--is-active {
        border: 1px solid color(shamrock);
        background: linear-gradient(
          90deg,
          color(sky-blue) 0%,
          color(sky-blue-light) 100%
        );
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__content {
      padding: 16px 0;
      border: 1px solid color(grey-whisper);
      border-bottom: unset;

      @include tablet {
        padding: 16px 20px;
      }

      &:last-child {
        border-bottom: 1px solid color(grey-whisper);
        margin-bottom: 24px;
      }
    }

    &__subtitle,
    &__slider {
      padding: 0 16px;

      @include tablet {
        padding: 0;
      }
    }

    &__slide {
      &--is-active {
        border: 1px solid #1dbd9e;
        background: linear-gradient(
          106deg,
          color(hover-blue) 0%,
          color(special-bg) 100%
        );
      }
    }
  }
}
</style>
