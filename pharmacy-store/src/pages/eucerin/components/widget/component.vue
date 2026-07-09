<template>
  <div :class="b(true)">
    <div :class="b('banner-section')">
      <HomeBanner :main-slider="banners" />
    </div>

    <div :class="b('categories')">
      <nuxt-link
        v-for="(category, index) in categoriesItemsFirstSection()"
        :key="index"
        :class="b('cat-link')"
        :to="category.link"
      >
        <img :class="b('cat-image')" :src="category.image" alt="" />
      </nuxt-link>
    </div>

    <div :class="b('categories')">
      <nuxt-link
        v-for="(category, index) in categoriesItemsSecondSection()"
        :key="index"
        :class="b('cat-link')"
        :to="category.link"
      >
        <img :class="b('cat-image')" :src="category.image" alt="" />
      </nuxt-link>
    </div>

    <UiSkeleton v-if="isLoading" height="358px" />
    <template v-else>
      <h2 :class="b('sub-title')">
        {{ $t('manufacturer.news') }}
      </h2>
      <div :class="b('banner-section')">
        <ProductSwiper
          v-if="eucerinNewProducts?.length"
          :products="eucerinNewProducts as ProductCardData[]"
        />
      </div>

      <h2 :class="b('sub-title')">
        {{ $t('manufacturer.hits') }}
      </h2>
      <div :class="b('banner-section')">
        <ProductSwiper
          v-if="eucerinNewProducts?.length"
          :products="eucerinBestProducts as ProductCardData[]"
        />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useStyle } from '@/shared/lib/style';
import { ProductSwiper } from '@/features/product/products-swiper';
import { UiSkeleton } from '@/shared/ui/skeleton';
import useBrandProducts from '@/entities/brand-products/composables/useBrandProducts';
import {
  categoriesItemsFirstSection,
  categoriesItemsSecondSection,
} from '@/pages/eucerin/components/widget/model';
import { ProductCardData } from '@/features/product/card';
import { HomeBanner } from '@/pages/home/components/banner';
import { serverLog } from '@/shared/lib/server-log';
import { bannerApi, BannerSection, BannerSlotCode } from '@/entities/banner';

const {
  fetchEucerinProducts,
  isLoading,
  eucerinNewProducts,
  eucerinBestProducts,
} = useBrandProducts();

const banners = ref<BannerSection[]>([]);

onMounted(async () => {
  await getBanner();
  await fetchEucerinProducts();
});

async function getBanner() {
  try {
    const params = {
      page: 1,
      size: 40,
      q: BannerSlotCode.EUCERIN_PAGE,
    };

    const advansedata = await bannerApi.getAdvancedList({
      ...params,
    });

    if (advansedata && advansedata.list) {
      banners.value = advansedata.list;
    }
  } catch (error) {
    serverLog(error, true);
  }
}

const { b } = useStyle('eucerin-widget');
</script>

<style scoped lang="scss">
$block: 'eucerin-widget';

.#{$block} {
  &__banner-section {
    margin-bottom: 20px;
  }

  &__image {
    display: block;
    width: 100%;
  }

  &__categories {
    display: flex;
    width: 100%;
    gap: 20px;
    margin-bottom: 20px;
    flex-wrap: wrap;

    @include small-desktop {
      flex-wrap: nowrap;
    }
  }

  &__cat-link {
    width: calc(50% - 10px);
    border: 1px solid color(grey-concrete);

    @include small-desktop {
      width: 25%;
    }
  }

  &__cat-image {
    width: 100%;
  }

  &__sub-title {
    @include fontH2;
    line-height: 33.6px;
    text-transform: uppercase;
    color: color(black-dark);
    margin: 32px 0 12px 0;
  }
}
</style>
