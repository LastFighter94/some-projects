<template>
  <div :class="b()">
    <NuxtLazyHydrate when-idle>
      <HomeBanner v-if="mainSlider.length" :main-slider="mainSlider" />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <HomeMobileSearch />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <HomeMedicines />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <HomeOffers v-if="promotions?.length" :promotions="promotions" />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <div>
        <HomeBundles />
      </div>
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <ArticlesSlider
        v-if="articles?.length"
        :articles="articles"
        with-paddings
        :class="b('articles')"
      />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <BrandsBanners v-if="brand.length" :brand="brand" />
    </NuxtLazyHydrate>

    <NuxtLazyHydrate when-visible>
      <HomeLetters />
    </NuxtLazyHydrate>
  </div>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { HomeOffers } from '@/pages/home/components/366/offers';
import { HomeLetters } from '@/pages/home/components/letters';
import { BrandsBanners } from '@/features/brands-banners';
import { HomeMedicines } from '@/pages/home/components/medicines';
import { HomeBundles } from '@/pages/home/components/bundles';
import { HomeMobileSearch } from '@/pages/home/components/search';
import { HomeBanner } from '@/pages/home/components/banner';
import { useStyle } from '@/shared/lib/style';
import { PromotionItemData } from '@/entities/promotion';
import { BannerFromServer, BannerSection } from '@/entities/banner';
import { ArticlesSlider } from '@/features/articles/slider';
import { useArticlesSlider } from '@/features/articles/slider/composables/use-articles-slider';

defineProps({
  promotions: {
    type: Array as PropType<PromotionItemData[]>,
    default: () => [],
  },
  mainSlider: {
    type: Array as PropType<BannerSection[]>,
    default: () => [],
  },
  brand: {
    type: Array as PropType<BannerFromServer[]>,
    default: () => [],
  },
});

const { initArticle } = useArticlesSlider();

const articles = ref(await initArticle());

const { b } = useStyle('home-366');
</script>

<style scoped lang="scss">
$block: 'home-366';

.#{$block} {
  &__articles {
    margin-top: 12px;

    @include tablet {
      margin-top: 20px;
    }

    @include small-desktop {
      margin-top: 30px;
    }

    @include desktop {
      margin-top: 40px;
    }
  }
}
</style>
