<template>
  <UiContainer :with-paddings="false">
    <div :class="b(true)">
      <div :class="b('head')">
        <p :class="b('title')">Акции</p>
        <NuxtLink :to="routerPath.promotion()" :class="b('head-more')">
          Посмотреть все акции
        </NuxtLink>
      </div>
      <div :class="b('stocks')">
        <HomeStocksCard
          v-for="(stock, index) in promotions.slice(0, 4)"
          :key="index"
          :stock="stock"
        />
      </div>
      <div :class="b('swiper')">
        <swiper
          :modules="swiperOptions.modules"
          :slides-per-view="'auto'"
          :space-between="swiperOptions.spaceBetween"
          :navigation="true"
        >
          <swiper-slide
            v-for="(item, index) in promotions"
            :key="index"
            :class="b('slide')"
          >
            <div :class="b('card')">
              <HomeStocksCard :stock="item" />
            </div>
          </swiper-slide>
        </swiper>
      </div>
      <NuxtLink :to="routerPath.promotion()" :class="b('more')">
        <p>Посмотреть все акции</p>
      </NuxtLink>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import { UiContainer } from '@/shared/ui/blocks/container';
import { HomeStocksCard } from '@/pages/home/components/stocks/stocksCard';
import { useStyle } from '@/shared/lib/style';
import 'swiper/css';
import 'swiper/css/navigation';
import { PromotionItemData } from '@/entities/promotion';
import { routerPath } from '@/router';

defineProps({
  promotions: {
    type: Array as PropType<PromotionItemData[]>,
    default: () => [],
  },
});

const swiperOptions = {
  modules: [Navigation],
  slidesPerView: 'auto',
  spaceBetween: 24,
  centeredSlides: true,
};

const { b } = useStyle('home-stocks');
</script>

<style scoped lang="scss">
$block: 'home-stocks';

.#{$block} {
  padding: 0 16px;
  margin-top: 32px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @include tablet {
    padding: 0;
  }

  @include small-desktop {
    margin-top: 46px;
    gap: 24px;
  }

  .#{$block} {
    &__head {
      @include tablet {
        padding: 0 20px;
      }

      @include tablet {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 27.5px;
      }
    }
    &__title {
      font-size: 24px;
      font-weight: 500;
      line-height: 28px;

      @include small-desktop {
        font-size: 28px;
        line-height: 36px;
      }
    }

    &__stocks {
      display: grid;
      grid-template-columns: 1fr 1fr;
      column-gap: 14px;
      gap: 20px 16px;
      border-bottom: 1px solid #e5e5e5;
      padding-bottom: 16px;

      @include tablet {
        display: none;
      }
    }

    &__more {
      display: flex;
      justify-content: center;
      color: color(primary);
      padding: 8px 0;
      background-color: #f2f5fa;
      border-radius: 4px;
      font-size: 14px;
      font-weight: 500;
      line-height: 20px;
      letter-spacing: 0.2px;
      text-decoration: none;

      @include tablet {
        display: none;
      }
    }

    &__head-more {
      display: none;

      @include tablet {
        display: block;
        color: color(primary);
        padding: 8px 12px;
        background-color: #f2f5fa;
        border-radius: 4px;
        font-size: 14px;
        font-weight: 500;
        line-height: 20px;
        letter-spacing: 0.2px;
        text-decoration: none;
      }
    }

    &__swiper {
      display: none;

      @include tablet {
        display: block;
      }
    }

    &__slide {
      width: 322px !important;
    }
  }

  :deep(.swiper-button-prev) {
    background-color: #fff;
    border-radius: 50%;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    width: 40px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    top: 40%;
  }

  :deep(.swiper-button-next) {
    background-color: #fff;
    border-radius: 50%;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    width: 40px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    top: 40%;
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

  .swiper {
    padding: 0 20px;

    @include small-desktop {
      padding: 0 27.5px;
    }
  }
}
</style>
