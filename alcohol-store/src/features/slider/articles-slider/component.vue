<template>
  <div :class="b()">
    <div :class="b('slides')">
      <swiper
        ref="swiperRef"
        :modules="modules"
        :slides-per-view="slidesPerView"
        :slides-per-group="slidesPerGroup"
        :navigation="navigationOptions"
        :pagination="paginationOptions"
        :class="b('swiper')"
        :autoplay="{ delay: 10000, disableOnInteraction: false }"
        :auto-height="false"
        @slide-change="onSlideChange"
        @init="onInit"
      >
        <swiper-slide v-for="(article, index) in items" :key="index">
          <NuxtLink :to="'/'" :class="b('article-slide')">
            <MediaImage
              :file="article.img"
              :class="b('image')"
              :size="ProductImageSizes.L"
              :has-badge="hasBadge"
              :badge-text="badgeText"
            />
            <span>{{ article.title }}</span>
            <span v-if="'bottomText' in article && article.bottomText">
              {{ article.bottomText }}
            </span>
          </NuxtLink>
        </swiper-slide>
      </swiper>
      <ButtonCircle
        v-show="currentSlideIndex !== 0"
        :class="`custom-swiper-button-prev-${id} custom-swiper-absolute-prev`"
        :icon="'bigArrowRight'"
        :rotate-degree="RotateDegrees.Deg180"
      />
      <ButtonCircle
        v-show="!isLastSlide"
        :class="`custom-swiper-button-next-${id} custom-swiper-absolute-next`"
        :icon="'bigArrowRight'"
      />
    </div>
  </div>

  <div :class="b('pagination-wrapper')">
    <div :class="`swiper-pagination-${id} swiper-pagination--primary-${id}`" />
  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '~/assets/css/swiper-pagination.scss';
import { useStyle } from '~/shared/lib/style.ts';
import { ButtonCircle } from '~/shared/ui/ui-button/button-circle';
import { RotateDegrees } from '~/shared/ui/ui-button/button-circle/model.ts';
import { useSwiper } from '~/features/composables/useSwiper.ts';
import { MediaImage } from '~/features/media/image';
import { ProductImageSizes } from '~/features/product/card/shared/image';
import { type ArticleItemData } from '~/entities/article/model';
import type { NewsItemData } from '~/entities/news';

const props = withDefaults(
  defineProps<{
    id: number;
    items: (ArticleItemData | NewsItemData)[];
    hasBadge?: boolean;
    badgeText?: string;
  }>(),
  {
    hasBadge: false,
  },
);

const {
  swiperRef,
  currentSlideIndex,
  slidesPerView,
  slidesPerGroup,
  onSlideChange,
  isLastSlide,
  onInit,
  modules,
  navigationOptions,
  paginationOptions,
} = useSwiper(
  { id: props.id },
  {
    totalSlides: props.items.length ?? 0,
    slidesPerBreakpoint: {
      little: 1,
      medium: 3,
      big: 4,
    },
    slidesPerView: 4,
  },
);

const { b } = useStyle('articles-slider');
</script>

<style scoped lang="scss">
$block: 'articles-slider';

.#{$block} {
  font-family: Manrope, serif;
  height: auto;
  display: flex;
  flex-direction: column;

  &__slides {
    height: auto;
    width: 100%;
    position: relative;
    flex-grow: 1; // занимает всё доступное пространство (остаток)
    align-items: stretch;
    overflow: hidden;
  }

  &__swiper {
    border-radius: 20px;

    .swiper-wrapper {
      display: flex;
    }

    .swiper-slide {
      padding: 8px;
    }
  }

  &__article-slide {
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 12px;
    text-decoration: none;

    > span {
      color: color('text-pr');
      font-size: 16px;
      font-style: normal;
      font-weight: 600;
      line-height: 140%; /* 22.4px */
    }
  }

  &__article-image-block {
    height: 200px;
    border-radius: 16px;
    padding: 10px;
    background-size: cover;

    > span {
      display: inline-flex;
      padding: 5px 10px;
      align-items: flex-start;
      gap: 10px;
      border-radius: 8px;
      background-color: color('white', 0.8);
      color: color('amethyst-purple');
    }
  }

  &__pagination-wrapper {
    margin-top: 40px;
    width: 100%;
    height: 20px;
    z-index: 20;
    pointer-events: auto;
    display: block;

    @include desktop {
      display: none;
    }
  }
}
</style>
