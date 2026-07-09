<template>
  <div :class="b(true)">
    <UiContainer>
      <div :class="b('swiper')">
        <swiper :modules="swiperOptions.modules" slides-per-view="auto">
          <swiper-slide
            v-for="(item, index) in riskImages"
            :key="index"
            :class="b('slide')"
          >
            <div :class="b('card')">
              <img :class="b('image')" :src="item" alt="image" />
            </div>
          </swiper-slide>
          <p :class="b('desktop-description')">
            UVA — УФ-лучи типа А. UVB — УФ-лучи типа В.
          </p>
        </swiper>
      </div>

      <div :class="b('mobile')">
        <div :class="b('items-container')">
          <div
            v-for="(images, key) in riskImages"
            :key="key"
            :class="b('items')"
          >
            <img :src="images" :class="b('items-images')" alt="risk-image" />
          </div>
        </div>
      </div>
      <p :class="b('mobile-description')">
        UVA — УФ-лучи типа А. UVB — УФ-лучи типа В.
      </p>
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/vue';

import Risk from '@/public/placeholder/gz/risks/risk.png';
import Risk2 from '@/public/placeholder/gz/risks/risk2.png';
import Risk3 from '@/public/placeholder/gz/risks/risk3.png';
import Risk4 from '@/public/placeholder/gz/risks/risk4.png';
import { useStyle } from '@/shared/lib/style';
import { UiContainer } from '@/shared/ui/blocks/container';

const swiperOptions = {
  modules: [Navigation],
  centeredSlides: true,
};

const riskImages = [Risk, Risk2, Risk3, Risk4];

const { b } = useStyle('risks');
</script>

<style scoped lang="scss">
$block: 'risks';

.#{$block} {
  @include tablet {
    border-radius: 0 0 40px 40px;
    border-bottom: 1px solid color(silver-haze);
    background-color: color(alabaster);
  }

  &__swiper {
    display: none;

    @include tablet {
      display: block;
      padding-top: 83px;
    }
  }

  &__mobile {
    margin-top: 15px;
    padding: 5px 10px;
    border-radius: 40px;
    border: 1px solid color(silver-haze);
    background-color: color(alabaster);

    @include tablet {
      display: none;
    }
  }

  &-items-container {
    @include tablet {
      display: flex;
    }
  }

  &__mobile-description,
  &__desktop-description {
    color: #aeaeae;
  }

  &__mobile-description {
    @include fontRegular;
    text-align: center;
    margin-top: 28px;

    @include tablet {
      display: none;
    }
  }

  &__desktop-description {
    display: none;

    @include tablet {
      @include fontRegH4;
      display: block;
      padding-top: 80px;
      padding-bottom: 40px;
    }
  }

  &__items {
    margin: 10px 0;
    @include tablet {
      max-width: 514px;
      width: 100%;
      margin: 0 13px;
    }

    &-images {
      width: 100%;
    }
  }

  &__card {
    width: 100%;
  }

  &__image {
    width: 100%;
  }

  &__slide {
    max-width: 514px;
    margin: 0 13px;

    @include tablet {
      cursor: grab;

      &:active {
        cursor: grabbing;
      }
    }
  }
}
</style>
