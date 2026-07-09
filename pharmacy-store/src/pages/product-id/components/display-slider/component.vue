<template>
  <div :class="b(true)">
    <div :class="b('tablet')">
      <ProductImage
        :class="b('tablet-main-image')"
        :poster="mainImage"
        :size="ProductImageSizes.L"
        itemprop="image"
        itemscope=""
        itemtype="http://schema.org/ImageObject"
        :lazy-loading="false"
        itemprop-image="contentUrl"
        @click="onOpenGallery"
      />

      <div v-if="hasMultipleProductImages" :class="b('tablet-wrapper')">
        <UiIcon
          :name="IconName.ARROW_RIGHT_SMALL"
          :class="b('navigation-left', { disabled: currentIndex === 0 })"
          width="24"
          height="24"
          @click="prev"
        />
        <swiper
          :slides-per-view="sliderPerView"
          :navigation="{
            prevEl: '.product-display-slider__navigation-left',
            nextEl: '.product-display-slider__navigation-right',
          }"
          :thumbs="{ swiper: thumbsSwiper }"
          space-between="8"
          :modules="[FreeMode, Navigation, Thumbs]"
        >
          <swiper-slide v-for="(image, index) in slides" :key="index">
            <ProductImage
              :class="b('tablet-image', { active: currentIndex === index })"
              :poster="image"
              :size="ProductImageSizes.XS"
              @click="onToggleSlide(index)"
            />
          </swiper-slide>
        </swiper>
        <UiIcon
          :name="IconName.ARROW_RIGHT_SMALL"
          :class="
            b('navigation-right', {
              disabled: currentIndex === slides.length - 1,
            })
          "
          width="24"
          height="24"
          @click="next"
        />
      </div>
    </div>
    <swiper
      :slides-per-view="1"
      :modules="[Pagination]"
      :pagination="{ clickable: true }"
      :class="b('mobile')"
      :space-between="8"
    >
      <swiper-slide v-for="(image, index) in slides" :key="index">
        <ProductImage
          :class="b('image', { active: currentIndex === index })"
          :poster="image"
          :size="ProductImageSizes.M"
          @click="onOpenGalleryByIndex(index)"
        />
      </swiper-slide>

      <div :class="b('additional-controls')">
        <ImportantProductButton
          :ext-id="extId"
          :important-product-id="importantProductId"
        />

        <FavoriteButton
          v-if="is366"
          :class="b('favorite')"
          :data-for-analytics="dataForAnalytics"
          :url="url"
        />
      </div>
    </swiper>

    <div :class="b('sub-text')">
      <p :class="b('bottom')">
        {{ $t('product.slider.subText') }}
      </p>
      <p v-if="!is366" :class="b('bottom')">
        {{ $t('product.slider.consultText') }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { FreeMode, Navigation, Thumbs, Pagination } from 'swiper/modules';
import { useRuntimeConfig } from 'nuxt/app';
import { PropType, ref, computed } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { useStyle } from '@/shared/lib/style';
import { THEME } from '@/shared/lib/theme';
import { FavoriteButton } from '@/features/product/favorite-button';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

import { FileDto } from '@/entities/product';
import {
  ProductImage,
  ProductImageSizes,
} from '@/features/product/card/shared/image';
import {
  ProductDisplaySliderEvents,
  ProductDisplaySliderEventNames,
} from './model.ts';
import { GtmEventForCart } from '@/features/analytics/gtm';
import { ImportantProductButton } from '@/features/product/important-product-button';

const props = defineProps({
  slides: {
    type: Array as PropType<FileDto[]>,
    default: () => [],
  },
  url: {
    type: String,
    default: '',
  },
  dataForAnalytics: {
    type: Object as PropType<GtmEventForCart | null>,
    default: () => null,
  },
  productId: {
    type: String,
    default: '',
  },
  extId: {
    type: String,
    default: '',
  },
  importantProductId: {
    type: String,
    default: '',
  },
});

const emit = defineEmits<ProductDisplaySliderEvents>();

const currentIndex = ref(0);
const thumbsSwiper = ref(null);

const mainImage = computed(() => {
  return props.slides[currentIndex.value] || null;
});

const sliderPerView = computed(() => {
  return props.slides.length > 3 ? 'auto' : props.slides.length;
});

const hasMultipleProductImages = computed(() => {
  return props.slides.length > 1;
});

const next = () => {
  if (currentIndex.value < props.slides.length - 1) {
    currentIndex.value += 1;
  }
};

const prev = () => {
  if (currentIndex.value > 0) {
    currentIndex.value -= 1;
  }
};

const {
  public: { theme },
} = useRuntimeConfig();

const onToggleSlide = (index: number) => {
  currentIndex.value = index;
};
function onOpenGallery() {
  emit(ProductDisplaySliderEventNames.SELECTED_SLIDE, currentIndex.value);
}
function onOpenGalleryByIndex(index: number) {
  emit(ProductDisplaySliderEventNames.SELECTED_SLIDE, index);
}

const is366 = theme === THEME.THIRTY_SIX_SIX;
const { b } = useStyle('product-display-slider');
</script>

<style scoped lang="scss">
$block: product-display-slider;

.#{$block} {
  .swiper-slide {
    width: max-content;
  }
  .swiper {
    margin-left: 0;
  }
  .swiper-slide {
    @include small-desktop {
      width: 50px !important;
    }
  }
  &__mobile {
    @include small-desktop {
      display: none;
    }
  }

  :deep(.swiper-button-prev) {
    display: none;
  }

  :deep(.swiper-button-next) {
    display: none;
  }

  &__tablet-wrapper {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__navigation-left {
    cursor: pointer;
    transform: rotate(180deg);
    color: color(grey-nobel);
    margin-right: 8px;

    &--disabled {
      color: color(grey-whisper);
      cursor: not-allowed;
    }
  }

  &__navigation-right {
    color: color(grey-nobel);
    cursor: pointer;

    &--disabled {
      color: color(grey-whisper);
      cursor: not-allowed;
    }
  }

  &__sub-text {
    display: flex;
    flex-direction: column;
    margin-left: 10px;

    @include small-desktop {
      gap: 10px;
      margin-top: 10px;
    }
  }

  &__bottom {
    @include fontSmall(16px);
    color: color(grey-dim);
  }

  &__image {
    width: 100% !important;
    height: 200px;
    object-fit: contain;
  }

  &__tablet {
    display: none;

    @include small-desktop {
      max-width: 340px;
      display: flex;
      flex-direction: column;
    }
  }

  &__tablet-image {
    width: 72px;
    height: 72px;
    object-fit: cover;
    cursor: pointer;
  }

  &__tablet-right-icon {
    color: color(grey-nobel);
    cursor: pointer;

    &--disabled {
      color: color(grey-whisper);
      cursor: not-allowed;
    }
  }

  &__tablet-left-icon {
    cursor: pointer;
    transform: rotate(180deg);
    color: color(grey-nobel);

    &--disabled {
      color: color(grey-whisper);
      cursor: not-allowed;
    }
  }

  &__favorite {
    position: relative;
    width: max-content;
    margin-bottom: 5px;

    @include small-desktop {
      display: none;
    }
  }

  :deep(.swiper-pagination-clickable) {
    @include small-desktop {
      display: none;
    }
  }

  .swiper {
    @include small-desktop {
      max-width: 330px !important;
    }
  }

  &__tablet-main-image {
    cursor: pointer;
  }
}

.#{$block}--theme--366 {
  &.#{$block} {
    :deep(.swiper-pagination-clickable) {
      width: auto;
    }

    :deep(.favorite-btn__text) {
      display: block;
    }

    :deep(.swiper-pagination-bullet-active) {
      background-color: color(raiden-blue);
    }
  }

  .#{$block} {
    &__tablet-main-image {
      max-width: 262px;
      height: 262px;
      width: 100%;
      align-self: center;
    }

    &__tablet-image {
      @include small-desktop {
        width: 50px;
        height: 50px;
      }
      &--active {
        border: 1px solid color(raiden-blue);
      }
    }

    &__bottom {
      max-width: 360px;
      font-size: 14px;
      line-height: 20px;
      display: none;

      @include tablet {
        max-width: 100%;
        display: block;
        margin-top: 4px;
      }
    }

    &__additional-controls {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      border-bottom: 1px solid color(grey-whisper);
      padding: 16px 0;
      gap: 12px;
    }
  }
}

.#{$block}--theme--gz {
  border-bottom: 1px solid color(grey-whisper);
  padding-bottom: 16px;
  margin-bottom: 8px;

  @include tablet {
    border: none;
    padding: 0;
    margin: 0;
  }
  :deep(.swiper-pagination-bullet-active) {
    background-color: color(grey-nobel);
    width: 12px;
    height: 12px;
    margin: -2px 4px;
  }

  .#{$block} {
    &__tablet-main-image {
      max-width: 350px;
      max-height: 350px;
      width: 100%;
    }

    &__tablet-image {
      @include small-desktop {
        width: 50px;
        height: 50px;
      }
      &--active {
        border: 1px solid color(grey-whisper);
      }
    }

    &__image {
      margin-bottom: 25px;
    }
  }
}
</style>
