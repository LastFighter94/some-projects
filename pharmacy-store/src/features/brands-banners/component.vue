<template>
  <UiContainer :with-paddings="false">
    <div :class="b(true)">
      <div v-if="!hideTitle" :class="b('title-container')">
        <p :class="b('title')">Производители</p>

        <div v-if="isDefaultTheme" :class="b('nav-container')">
          <MediaCarouselNavButtons v-model="navigationProps" />
        </div>
      </div>

      <div :class="b('brands-swiper')">
        <swiper
          :modules="modules"
          :slides-per-view="'auto'"
          :space-between="'16'"
          :navigation="isDefaultTheme ? navigationProps : true"
        >
          <swiper-slide
            v-for="(item, index) in brand"
            :key="index"
            :class="b('slide')"
          >
            <NuxtLink :to="item.url" :class="b('brand')">
              <MediaImage
                :file="
                  item.desktopBannerUrl ||
                    item.mobileBannerUrl ||
                    item.tabletBannerUrl
                "
                :size="ImageFormatFromServer.L"
                :class="b('img')"
              />
            </NuxtLink>
          </swiper-slide>
        </swiper>
      </div>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { PropType, reactive } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import { NavigationOptions } from 'swiper/types';
import { UiContainer } from '@/shared/ui/blocks/container';
import { useStyle } from '@/shared/lib/style';
import { BannerFromServer } from '@/entities/banner';
import { MediaImage } from '@/features/media/image';
import { ImageFormatFromServer } from '@/app/api';
import { MediaCarouselNavButtons } from '@/features/media/carousel-nav-btns';

defineProps({
  brand: {
    type: Array as PropType<BannerFromServer[]>,
    default: () => [],
  },
  hideTitle: {
    type: Boolean,
    default: false,
  },
});

const modules = [Navigation];
const {
  public: { isDefaultTheme },
} = useRuntimeConfig();
const navigationProps = reactive<NavigationOptions>({
  nextEl: null,
  prevEl: null,
});

const { b } = useStyle('home-brands');
</script>

<style scoped lang="scss">
$block: 'home-brands';

.#{$block} {
  &__title {
    line-height: 28px;

    @include small-desktop {
      line-height: 36px;
    }
  }

  &__brands {
    display: flex;
    gap: 16px;
  }
}

.#{$block}--theme--366 {
  margin-top: 20px;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  @include tablet {
    padding: 0 20px;
  }

  @include small-desktop {
    padding: 0 40px;
    margin-top: 30px;
    gap: 22px;
  }

  @include desktop {
    margin-top: 41px;
  }

  .#{$block} {
    &__title {
      font-size: 20px;
      font-weight: 700;

      @include small-desktop {
        font-size: 28px;
      }
    }

    &__brand {
      padding: 19px 0;

      @include small-desktop {
        padding: 24px 27px;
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

    &__brands-swiper {
      height: 190px;
    }

    &__slide {
      width: 214px;
    }

    &__img {
      max-width: 152px;
      overflow: hidden;
    }
  }
}

.#{$block}--theme--gz {
  margin-top: 32px;

  @include tablet {
    margin-top: 32px;
    padding: 0;
  }

  @include small-desktop {
    margin-top: 46px;
  }

  @include over-desktop {
    margin-top: 42px;
  }

  .#{$block} {
    &__title {
      margin: 0 16px 22px 16px;
      font-size: 24px;
      font-weight: 500;

      @include tablet {
        margin: 0 20px 22px 20px;
      }

      @include small-desktop {
        margin: 0 27.5px 22px 27.5px;
        font-size: 28px;
      }
    }

    &__brands {
      @include small-desktop {
        display: none;
      }
    }

    &__brand {
      display: block;
      padding: 5px 26px 5px 33px;
      //padding: 24px 26px 24px 33px;
      border: 1px solid color(grey-whisper);
      border-radius: 12px;
    }

    &__slide {
      width: 214px;
    }

    &__img {
      max-width: 152px;
      height: 76px;
      overflow: hidden;
    }
  }

  :deep(.utility-reel__wrapper) {
    padding: 0 16px;

    @include tablet {
      padding: 0 20px;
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
    padding: 0 27.5px;
  }
}
</style>
