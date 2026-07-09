<template>
  <div :class="b(true)">
    <div :class="b('banner-section')">
      <picture>
        <source
          :srcset="MainBannerDesktop"
          :media="`(min-width: ${Media.desktop}px)`"
        />
        <img
          :class="b('banner-section-image')"
          :src="MainBannerMobile"
          alt=""
        />
      </picture>

      <div :class="b('products-swiper')">
        <swiper
          :slides-per-view="2"
          :modules="modules"
          :space-between="12"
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
        >
          <swiper-slide
            v-for="(item, index) in artraGallery"
            :key="index"
            :class="b('slide')"
          >
            <NuxtLink
              :class="b('link')"
              :to="routerPath.productId(item.url || '/')"
            >
              <img
                :key="item.id"
                :class="b('image')"
                :src="item.imageUrl"
                alt="image"
              />
            </NuxtLink>
          </swiper-slide>
        </swiper>
      </div>
    </div>

    <ProductSwiper
      v-if="artraProducts?.length"
      :class="b('products')"
      :products="artraProducts"
    />
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { NavigationOptions, Swiper as SwiperClass } from 'swiper/types';
import { Navigation } from 'swiper/modules';
import { routerPath } from '@/router';
import { useStyle } from '@/shared/lib/style';
import { Media } from '@/shared/lib/media.ts';
import { artraGallery } from '@/pages/artra/components/widget/model';
import { ProductSwiper } from '@/features/product/products-swiper';
import useBrandProducts from '@/entities/brand-products/composables/useBrandProducts';
import MainBannerDesktop from '@/public/placeholder/global/artra/main-banner-desktop.png';
import MainBannerMobile from '@/public/placeholder/global/artra/main-banner-mobile.png';
import 'swiper/css';

const modules = [Navigation];
const swiperRef = ref<SwiperClass | null>(null);

const { fetchArtraProducts, artraProducts } = useBrandProducts();

const navigationProps = reactive<NavigationOptions>({
  nextEl: null,
  prevEl: null,
});

function onInitSwiper(swiper: SwiperClass) {
  swiperRef.value = swiper;
}

onMounted(async () => {
  await fetchArtraProducts();
});

const { b } = useStyle('artra-widget');
</script>

<style scoped lang="scss">
$block: 'artra-widget';

.#{$block} {
  &__banner-section {
    padding: 0 16px;

    &-image {
      width: 100%;
    }
  }

  &__products-swiper {
    margin-top: 19px;

    @include small-desktop {
      margin-top: 24px;
    }
  }

  &__slide {
    display: flex;
    justify-content: center;
    max-width: 172px;

    @include small-desktop {
      max-width: 386px;
      gap: 40px;
      padding-left: 10px;
    }
  }

  &__link {
    text-decoration: none;
  }

  &__image {
    max-width: 142px;
    max-height: 138px;

    @include small-desktop {
      max-width: 346px;
      max-height: 336px;
    }
  }

  &__products {
    margin: 52px 0 72px 0;
  }
}
</style>
