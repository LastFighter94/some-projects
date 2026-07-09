<template>
  <UiContainer>
    <UtilityIntersectionObserver @intersect="onIntersect">
      <div :class="b()">
        <div :class="b('title-container')">
          <p :class="b('title')">
            <NuxtLink :to="routerPath.promotion()" :class="b('link-title')">
              Спецпредложения
            </NuxtLink>
          </p>

          <div :class="b('nav-container')">
            <MediaCarouselNavButtons v-model="navigationProps" />
          </div>
        </div>
        <div :class="b('offers')">
          <swiper
            :slides-per-view="2"
            :modules="modules"
            :space-between="12"
            :class="b('swiper-wrp', { initialize: !initializedSwiper })"
            :breakpoints="{
              768: {
                slidesPerView: 3,
              },
              960: {
                slidesPerView: 4,
                spaceBetween: 32,
              },
            }"
            :navigation="navigationProps"
            @init="onInitSwiper"
            @active-index-change="handleActiveIndexChange"
          >
            <swiper-slide
              v-for="(promo, index) in promotions"
              :key="index"
              :class="b('slide')"
            >
              <NuxtLink :to="promo.link" :class="b('link')">
                <AdBlock :picture="promo" @click.prevent />

                <MediaImage
                  :file="promo.img"
                  :class="b('image')"
                  :size="ProductImageSizes.L"
                />
                <p :class="b('text')">{{ promo.title }}</p>
              </NuxtLink>
            </swiper-slide>
          </swiper>
        </div>
      </div>
    </UtilityIntersectionObserver>
  </UiContainer>
</template>

<script setup lang="ts">
import { ref, onMounted, PropType, reactive } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import { NavigationOptions, Swiper as SwiperClass } from 'swiper/types';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';
import { PromotionItemData } from '@/entities/promotion';
import 'swiper/css';
import { ProductImageSizes } from '@/entities/product';
import { MediaImage } from '@/features/media/image';
import { routerPath } from '@/router';
import { MediaCarouselNavButtons } from '@/features/media/carousel-nav-btns';
import { AdBlock } from '@/features/banner/ad';
import { UtilityIntersectionObserver } from '@/shared/ui/utility/intersection-observer';
import { gtmEvent, GtmPromoViewType } from '@/features/analytics/gtm';

const props = defineProps({
  promotions: {
    type: Array as PropType<PromotionItemData[]>,
    default: () => [],
  },
});

const modules = [Navigation];

const initializedSwiper = ref(false);
const viewedProductsByIndex = ref(0);
const swiperRef = ref<SwiperClass | null>(null);
const navigationProps = reactive<NavigationOptions>({
  nextEl: null,
  prevEl: null,
});

onMounted(() => {
  initializedSwiper.value = true;
});

const { b } = useStyle('home-offers');

function onIntersect() {
  if (!swiperRef.value) {
    return;
  }

  gtmEvent.promoViewList(formBannersData());
}

function handleActiveIndexChange(swiper: SwiperClass) {
  gtmEvent.promoViewList(formBannersData());
}

function onInitSwiper(swiper: SwiperClass) {
  swiperRef.value = swiper;
}

function formBannersData() {
  if (!swiperRef.value) {
    return [];
  }

  const visibleSlides = swiperRef.value.params.slidesPerView as number;
  const { activeIndex } = swiperRef.value;
  const lastProductIndex = visibleSlides + activeIndex - 1;

  const initSliceIndex =
    viewedProductsByIndex.value > 0
      ? viewedProductsByIndex.value + 1
      : viewedProductsByIndex.value;

  const list = props.promotions.slice(initSliceIndex, lastProductIndex + 1);

  const data: GtmPromoViewType[] = list.map(
    (promotion: PromotionItemData, index) => ({
      creative: promotion.img?.links?.L || '',
      creative_slot: 'special-offers-slot',
      id: String(promotion.adId || index),
      name: promotion.title,
      position: index + initSliceIndex,
    }),
  );

  viewedProductsByIndex.value = lastProductIndex;

  return data;
}
</script>

<style scoped lang="scss">
$block: 'home-offers';

.#{$block} {
  margin-top: 12px;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  @include tablet {
    margin-top: 20px;
    padding: 0;
  }

  @include small-desktop {
    margin-top: 30px;
    gap: 20px;
  }

  @include desktop {
    margin-top: 40px;
  }

  &__title {
    font-size: 20px;
    font-weight: 700;
    line-height: 28px;

    @include small-desktop {
      font-size: 28px;
      line-height: 36px;
    }
  }

  &__image {
    width: 100%;
  }

  &__link {
    color: color(mine-shaft);
    text-decoration: none;

    @include hover {
      color: color(secondary);
    }
  }

  &__link-title {
    color: color(mine-shaft);
    text-decoration: none;

    @include hover {
      color: color(secondary);
    }
  }

  &__text {
    font-size: 14px;
    font-weight: 700;
    line-height: 20px;

    @include small-desktop {
      font-size: 16px;
      line-height: 24px;
    }
  }

  &__title-container {
    position: relative;
    height: fit-content;
    width: 100%;
  }

  &__nav-container {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    right: 0;
  }
}
</style>

<style lang="scss">
$block: 'home-offers';

.#{$block} {
  &__swiper-wrp {
    &--initialize {
      & > .swiper-wrapper {
        display: flex;
        grid-column-gap: 12px;

        @include small-desktop {
          grid-column-gap: 32px;
        }

        & > .swiper-slide {
          width: 50%;

          @include tablet {
            width: 33%;
          }

          @include small-desktop {
            width: 25%;
          }
        }
      }
    }
  }
}
</style>
