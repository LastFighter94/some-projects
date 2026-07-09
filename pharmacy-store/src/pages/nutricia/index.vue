<template>
  <UiBreadcrumbs :list="breadcrumbs" />
  <UiContainer :class="b(true)">
    <div :class="b('container', { section: 'first' })">
      <img
        :src="NutriciaLogoWide"
        alt=""
        :class="b('img-block', { screen: 'wide' })"
      />
      <img
        :src="NutriciaLogoNarrow"
        alt=""
        :class="b('img-block', { screen: 'narrow' })"
      />

      <div :class="b('container')">
        <img
          :src="NutriciaBrandWide"
          alt=""
          :class="b('img-block', { screen: 'wide' })"
        />
        <img
          :src="NutriciaBrandNarrow"
          alt=""
          :class="b('img-block', { screen: 'narrow' })"
        />
      </div>
    </div>

    <div :class="b('container', { section: 'text' })">
      <p :class="b('text-block')">
        {{ companyDescription }}
      </p>
    </div>

    <div :class="b('container', { section: 'slider' })">
      <swiper
        :class="b('swiper')"
        :breakpoints="{
          1024: {
            slidesPerView: 4,
          },
          768: {
            slidesPerView: 3,
          },
          465: {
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
          <NuxtLink :to="slide.link" :class="b('slide-link')">
            <img :src="slide.image" alt="" :class="b('slide-image')" />
          </NuxtLink>
        </swiper-slide>
      </swiper>
    </div>

    <div
      v-if="!isLoading && brandProductsHits?.length"
      :class="b('products-block')"
    >
      <h2 :class="b('sub-title')">
        {{ $t('manufacturer.hits') }}
      </h2>
      <div :class="b('banner-section')">
        <ProductSwiper
          :products="brandProductsHits as ProductCardData[]"
          navigation-props
        />
      </div>
    </div>

    <div :class="b('container', { section: 'first' })">
      <img
        :src="NutriciaSpeacialFood"
        alt=""
        :class="b('img-block', { screen: 'wide' })"
      />
    </div>

    <div :class="b('container', { section: 'first' })">
      <swiper
        :class="b('swiper')"
        :slides-per-view="1"
        :modules="[Navigation]"
        :space-between="28"
        navigation
      >
        <swiper-slide key="1" :class="b('slide')">
          <img :src="NutriciaSlide0" alt="" :class="b('img-block')" />
        </swiper-slide>

        <swiper-slide key="2" :class="b('slide')">
          <img :src="NutriciaSlide1" alt="" :class="b('img-block')" />
        </swiper-slide>

        <swiper-slide key="3" :class="b('slide')">
          <img :src="NutriciaSlide2" alt="" :class="b('img-block')" />
        </swiper-slide>

        <swiper-slide key="4" :class="b('slide')">
          <img :src="NutriciaSlide3" alt="" :class="b('img-block')" />
        </swiper-slide>
      </swiper>
    </div>

    <BannerEndToEnd />

    <div :class="b('container', { section: 'first' })">
      <img
        :src="NutriciaFooter"
        alt=""
        :class="b('img-block', { screen: 'wide' })"
      />
    </div>
  </UiContainer>
</template>
<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Pagination, Navigation } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { onMounted, ref } from 'vue';
import { useRequestURL } from 'nuxt/app';
import { UiContainer } from '@/shared/ui/blocks/container';
import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
import { routerPath } from '@/router';
import { useCityStore } from '@/entities/city';
import { seoConfig } from '@/shared/config';
import { useStyle } from '@/shared/lib/style';
import NutriciaLogoWide from '@/public/nutricia/logo-wide-screen.jpg';
import NutriciaLogoNarrow from '@/public/nutricia/logo-narrow-screen.jpg';
import NutriciaBrandWide from '@/public/nutricia/brands-wide-screen.png';
import NutriciaBrandNarrow from '@/public/nutricia/brands-narrow-screen.jpg';
import NutriciaSpeacialFood from '@/public/nutricia/special-food.png';
import NutriciaFooter from '@/public/nutricia/footer.png';
import NutriciaSlide0 from '@/public/nutricia/0.jpg';
import NutriciaSlide1 from '@/public/nutricia/1.jpg';
import NutriciaSlide2 from '@/public/nutricia/2.jpg';
import NutriciaSlide3 from '@/public/nutricia/3.jpg';
import { companyDescription, sliderItems } from '@/pages/nutricia/model';
import { ProductCardData } from '@/features/product/card';
import { ProductSwiper } from '@/features/product/products-swiper';
import { productApi } from '@/entities/product';
import { BrandProductCodes } from '@/entities/brand-products/model';
import { catalogApi } from '@/entities/catalog';
import { BannerEndToEnd } from '@/features/banner/end-to-end';

const pageUrl = useRequestURL();
const cityStore = useCityStore();
const breadcrumbs = [
  { name: cityStore.mainPageName, link: routerPath.index() },
  { name: 'Nutricia' },
];

const brandProductsHits = ref<ProductCardData[]>([]);
const isLoading = ref(false);

onMounted(async () => {
  const { productIds } = await productApi.getBrandProduct(
    BrandProductCodes.NUTRICIA_HITS,
  );

  if (productIds?.length) {
    brandProductsHits.value =
      (await catalogApi.getCatalogProductsByIds(
        productIds,
        BrandProductCodes.NUTRICIA_HITS,
      )) || [];
  }
});

useSeoMeta(seoConfig.nutricia(pageUrl));
const { b } = useStyle('nutricia');
</script>

<style scoped lang="scss">
$block: nutricia;

.#{$block} {
  &__img-block {
    width: 100%;
    object-fit: cover;

    &--screen--wide {
      display: none;

      @include desktop {
        display: block;
      }
    }

    &--screen--narrow {
      display: block;

      @include desktop {
        display: none;
      }
    }
  }

  &__text-block {
    @include fontRegularH3;
    line-height: 25.68px;
    color: color(deep-blue);
    margin-bottom: 32px;
    padding: 0 16px;

    @include tablet {
      padding: 0;
    }
  }

  &__swiper {
    padding: 0 28px;
  }

  &__slide-link {
    display: block;
  }

  &__slide-image {
    object-fit: cover;
    width: 100%;
    height: 100%;
    margin-bottom: 32px;
    padding: 0 20px;
  }

  &__sub-title {
    @include fontH2;
    line-height: 33.6px;
    text-transform: uppercase;
    margin-bottom: 12px;
  }

  &__products-block {
    padding: 40px;

    &:last-child {
      margin-bottom: 64px;
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__container {
      border: 1px solid color(grey-concrete);
      margin-bottom: 15px;
      padding: 20px 24px;

      &--section--first {
        padding: 0;
      }

      &--section--brands {
        border: none;
      }

      &--section--slider {
        padding: 40px 0 10px 0;
      }
    }

    &__sub-title {
      @include fontMedH1Little;
      line-height: 44px;
    }

    &__products-block {
      border: 1px solid color(grey-concrete);
      padding: 20px 24px;
      margin-bottom: 15px;
    }
  }

  :deep(.swiper-slide) {
    border-top: 1px solid color(grey-concrete);
  }
}
</style>
