<template>
  <div :class="b(true)">
    <div :class="b('banner-section')">
      <img :class="b('banner-section-image')" :src="MainBanner" alt="" />
    </div>

    <div :class="b('swiper-container')">
      <swiper
        :class="b(true)"
        :breakpoints="{
          1024: {
            slidesPerView: 3,
          },
          768: {
            slidesPerView: 2,
          },
          320: {
            slidesPerView: 1,
          },
        }"
      >
        <swiper-slide
          v-for="(slide, index) in sliderItems()"
          :key="index"
          :class="b('slide')"
        >
          <NuxtLink :to="slide.link" :class="b('link')">
            <img :src="slide.image" alt="" :class="b('slide-image')" />
            <p :class="b('slide-title')">{{ slide.title }}</p>
          </NuxtLink>
        </swiper-slide>
      </swiper>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import { useStyle } from '@/shared/lib/style';
import { sliderItems } from '@/pages/lectory366/components/widget/model.ts';
import MainBanner from '@/public/lectory/banner.jpg';

const { b } = useStyle('lectory366-widget');
</script>

<style scoped lang="scss">
$block: lectory366-widget;

.#{$block} {
  margin-bottom: 50px;

  &__banner-section {
    padding: 0 16px;
    margin-bottom: 35px;

    &-image {
      width: 100%;
    }
  }

  &__slide {
    padding: 0 20px;
  }

  &__link {
    text-decoration: none;
  }

  &__slide-image {
    object-fit: cover;
    width: 100%;
    height: 100%;
  }

  &__slide-title {
    @include fontBold18;
    line-height: 20px;
    color: color(black-dark);
  }
}
</style>
