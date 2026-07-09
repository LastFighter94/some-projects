<template>
  <UiContainer :with-paddings="false">
    <div :class="b()">
      <!--      <div :class="b('head')">-->
      <!--        <img-->
      <!--          :src="advicesHeadImg"-->
      <!--          alt=""-->
      <!--          :class="b('head-img')"-->
      <!--          loading="lazy"-->
      <!--        />-->
      <!--      </div>-->
      <div v-if="articles.length" :class="b('advices')">
        <div :class="b('top')">
          <p :class="b('title')">Здравсовет</p>
          <NuxtLink :to="routerPath.article()" :class="b('title-more')">
            Посмотреть все советы
          </NuxtLink>
        </div>
        <swiper
          :modules="swiperOptions.modules"
          slides-per-view="auto"
          :space-between="24"
          :navigation="isNavigationEnabled"
        >
          <swiper-slide
            v-for="(article, index) in articles"
            :key="index"
            :class="b('slide')"
          >
            <NuxtLink :to="article.link" :class="b('slide-content')">
              <MediaImage
                :file="article.img"
                :class="b('advice-img')"
                :size="ProductImageSizes.L"
              />
              <p :class="b('advice-text')">{{ article.title }}</p>
            </NuxtLink>
          </swiper-slide>
        </swiper>
      </div>
      <NuxtLink
        v-if="articles.length"
        :to="routerPath.article()"
        :class="b('more')"
      >
        Посмотреть все советы
      </NuxtLink>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import { onMounted, PropType, ref } from 'vue';
import { UiContainer } from '@/shared/ui/blocks/container';
import advicesHeadImg from '@/public/home/gz/advices/advices-head-img.png';
import { useStyle } from '@/shared/lib/style';
import 'swiper/css';
import 'swiper/css/navigation';
import { ArticleItemData } from '@/entities/article';
import { routerPath } from '@/router';
import { MediaImage } from '@/features/media/image';
import { ProductImageSizes } from '@/features/product/card/shared/image';

defineProps({
  articles: {
    type: Array as PropType<ArticleItemData[]>,
    default: () => [],
  },
});

const swiperOptions = {
  modules: [Navigation],
  slidesPerView: 'auto',
  centeredSlides: true,
};

const isNavigationEnabled = ref(true);

const updateNavigation = () => {
  isNavigationEnabled.value = window.innerWidth > 768;
};

onMounted(() => {
  window.addEventListener('resize', updateNavigation);
});

const { b } = useStyle('home-advices');
</script>

<style scoped lang="scss">
$block: 'home-advices';

.#{$block} {
  margin-top: 32px;

  &__head {
    @include tablet {
      margin: 0 20px;
    }

    @include small-desktop {
      margin: 0 27.5px;
    }
  }

  &__head-img {
    width: 100%;
  }

  &__advices {
    margin-top: 32px;

    @include tablet {
      margin-top: 48px;
    }

    @include small-desktop {
      margin-top: 48px;
    }
  }

  &__title {
    font-size: 24px;
    font-weight: 500;
    line-height: 28px;

    @include small-desktop {
      font-size: 28px;
      font-weight: 500;
      line-height: 36px;
    }
  }

  &__slide {
    width: 288px !important;

    @include tablet {
      width: 437px !important;
    }
  }

  &__slide-content {
    position: relative;
    max-width: 288px;

    @include tablet {
      max-width: 437px;
    }
  }

  &__advice-img {
    width: 100%;
    height: 210px;
    border-radius: 20px;
    position: relative;
    display: block;
    overflow: hidden;

    &:deep(img) {
      height: auto;
    }

    &:before {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      top: 40%;
      background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.7) 100%);
    }

    @include tablet {
      height: 310px;
    }
  }

  &__advice-text {
    color: color(white-light);
    position: absolute;
    bottom: 16px;
    right: 16px;
    left: 16px;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: 0.2px;

    @include small-desktop {
      font-size: 20px;
      line-height: 24px;
      bottom: 24px;
    }
  }

  &__top {
    margin: 0 16px 20px 16px;
    @include tablet {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin: 0 27.5px 26px 27.5px;
    }
  }

  &__more {
    margin: 16px 16px 16px;
    padding: 8px 0;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: color(blue-gray-fon);
    border-radius: 4px;
    font-weight: 500;
    line-height: 24px;
    color: color(primary);
    text-decoration: none;

    @include tablet {
      display: none;
    }
  }

  &__title-more {
    display: none;
    text-decoration: none;

    @include tablet {
      display: flex;
      padding: 8px 12px;
      align-items: center;
      background-color: #f0f3f6;
      border-radius: 4px;
      font-weight: 500;
      line-height: 24px;
      color: color(primary);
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

  .swiper-button-next {
    right: 10px;
  }

  .swiper-button-prev {
    left: 10px;
  }

  .swiper {
    padding: 0 16px;

    @include tablet {
      padding: 0 20px;
    }

    @include small-desktop {
      padding: 0 27.5px;
    }
  }
}
</style>
