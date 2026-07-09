<template>
  <UiContainer :with-paddings="false">
    <div :class="b()">
      <NuxtLink :to="linkBanner" :class="b('head')">
        <BannerPicture :picture="banner" :show-tablet="false">
          <template #default="{ img, imgTablet }">
            <img :src="img || imgTablet" alt="" :class="b('image')" />
          </template>
        </BannerPicture>
      </NuxtLink>

      <NuxtLazyHydrate when-visible>
        <div :class="b('bundles')">
          <HomeBundles />
        </div>
      </NuxtLazyHydrate>

      <div :class="b('content')">
        <p :class="b('title')">Популярные категории</p>
        <UiContainer>
          <div :class="b('categories')">
            <NuxtLink
              v-for="({ src, text, link }, index) in filteredPopulars"
              :key="index"
              :class="b('category')"
              :to="link"
            >
              <div
                :style="{ backgroundImage: `url(${src})` }"
                :class="b('cross-image')"
              />
              <p :class="b('text')">{{ text }}</p>
            </NuxtLink>
            <div v-if="hasMorePopular" :class="b('more')" @click="onShowMore">
              <p>Показать еще</p>
            </div>
          </div>
        </UiContainer>
        <div :class="b('categories-swiper')">
          <NuxtLink
            v-for="({ src, text, link }, index) in favoriteCategoriesMockData"
            :key="index"
            :class="b('category')"
            :to="link"
          >
            <div
              :style="{ backgroundImage: `url(${src})` }"
              :class="b('cross-image')"
            />
            <p :class="b('text')">{{ text }}</p>
          </NuxtLink>
        </div>
      </div>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { useAsyncData } from 'nuxt/app';
import { ref, computed } from 'vue';
import { UiContainer } from '@/shared/ui/blocks/container';
import { favoriteCategoriesMockData } from '@/pages/home/components/gz/favroite-categories/model';
import { useStyle } from '@/shared/lib/style';
import { bannerApi, BannerSection, BannerSlotCode } from '@/entities/banner';
import { BannerPicture } from '@/features/banner/picture';
import { HomeBundles } from '@/pages/home/components/bundles';

const banner = ref<BannerSection>(null);
const popularItemsCurrentSize = ref(4);

const linkBanner = computed(() => banner.value?.url);

await initBanner();

const filteredPopulars = computed(() => {
  return favoriteCategoriesMockData.slice(0, popularItemsCurrentSize.value);
});

const hasMorePopular = computed(() => {
  return favoriteCategoriesMockData.length > popularItemsCurrentSize.value;
});

function onShowMore() {
  popularItemsCurrentSize.value += 4;
}

async function initBanner() {
  const { data } = await useAsyncData('getAdBannerListForMainPage', () =>
    bannerApi.getList({
      page: 1,
      size: 1,
      q: BannerSlotCode.GZ_MAIN_PAGE_BANNER,
    }),
  );

  const serverData = data.value;

  if (serverData?.list.length) {
    // eslint-disable-next-line prefer-destructuring
    banner.value = serverData.list[0];
  }
}

const { b } = useStyle('favorite-categories');
</script>

<style scoped lang="scss">
$block: 'favorite-categories';

.#{$block} {
  &__head {
    display: block;
    margin: 32px 0;

    @include tablet {
      margin: 32px 20px;
    }

    @include small-desktop {
      margin: 44px 27.5px;
    }
  }

  &__image {
    width: 100%;
    min-height: 124px;

    @include small-tablet {
      border-radius: 12px;
      min-height: 200px;
    }

    @include small-desktop {
      min-height: 249px;
    }

    @include desktop {
      min-height: 320px;
    }
  }

  &__title {
    font-size: 24px;
    font-weight: 500;
    line-height: 32px;
    margin: 0 16px;

    @include tablet {
      margin: 0 20px;
    }

    @include small-desktop {
      font-size: 28px;
      font-weight: 500;
      line-height: 36px;
      margin: 0 27.5px;
    }
  }

  &__categories {
    margin: 12px 16px 0 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;

    @include tablet {
      margin: 12px 0 0 0;
    }

    @include small-desktop {
      display: none;
    }
  }

  &__categories-swiper {
    display: none;

    @include small-desktop {
      padding: 0 27.5px;
      margin-top: 24px;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr 1fr;
      gap: 16px;
    }
  }

  &__category {
    background: #f2f5fa;
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 16px;
    text-decoration: none;
    color: color(mine-shaft);

    @include hover {
      background: #e0e7f3;
      transition: 0.2s;
    }

    @include small-desktop {
      height: 80px;
    }
  }

  &__text {
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    letter-spacing: 0.2px;

    @include small-desktop {
      font-size: 16px;
      font-weight: 500;
      line-height: 24px;
    }
  }

  &__cross-image {
    min-width: 52px;
    min-height: 52px;
    background-size: cover;
    background-repeat: no-repeat;
  }

  &__more {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #f2f5fa;
    color: color(primary);
    border-radius: 4px;
    padding: 8px 0;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
  }

  .swiper-slide {
    background: #f2f5fa;
    height: calc((100% - 30px) / 2) !important;
    display: flex;
    align-items: center;
    gap: 16px;
    width: 282px;

    @include desktop {
      width: 322px !important;
    }

    @include over-desktop {
      width: 370px !important;
    }
  }

  .swiper {
    height: 200px;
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

  .swiper {
    padding: 0 27.5px;
  }

  &__bundles {
    margin-bottom: 32px;
  }
}
</style>
