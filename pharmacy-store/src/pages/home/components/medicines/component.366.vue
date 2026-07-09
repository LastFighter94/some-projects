<template>
  <UtilityIntersectionObserver @intersect="init">
    <UiContainer>
      <div :class="b()">
        <div :class="b('head')">
          <p :class="b('title')">По полочкам</p>
          <UiSkeleton
            v-if="isFirstTimeLoadTabs"
            height="400px"
            :class="b('skeleton')"
          />
          <div v-else :class="b('categories')">
            <HomeCategory
              :tabs="tabs"
              :active-index="activeIndexTab"
              :class="b('categories-block')"
              @change-tab="onChangeTab"
            />
            <MediaCarouselNavButtons
              v-for="(navigation, i) in navigationProps"
              v-show="currentTab && navigation.id === currentTab.id"
              :key="i"
              v-model="navigationProps[i]"
              :tab-id="navigation.id"
            />
          </div>
        </div>
        <div v-show="!isFirstTimeLoadTabs" :class="b('medicines')">
          <div v-if="isLoading" :class="b('spinner')">
            <UiSpinLoader :size="CATALOG_SPINNER_SIZE" />
          </div>

          <div v-if="isReadyNavButtons">
            <ProductSwiper
              v-for="tab in tabs"
              v-show="currentTab && tab.id === currentTab.id"
              ref="productSwiperRef"
              :key="tab.id"
              :tab-id="tab.id"
              :products="tab.products as ProductCardData[]"
              :navigation-props="getNavProps(tab.id)"
              @active-index-change="onChangeActiveSwiperIndex"
            />
          </div>
        </div>
      </div>
    </UiContainer>
  </UtilityIntersectionObserver>
</template>

<script setup lang="ts">
import { NavigationOptions } from 'swiper/types';
import { ref } from 'vue';
import { UiContainer } from '@/shared/ui/blocks/container';
import { HomeCategory } from '@/pages/home/components/categories';
import { ProductCardData } from '@/features/product/card';
import { useStyle } from '@/shared/lib/style';
import 'swiper/css';
import { CATALOG_SPINNER_SIZE } from '@/shared/config';
import { UiSpinLoader } from '@/shared/ui/spin-loader';
import { useAdProducts } from '@/pages/home/composables/use-ad-products';
import { UtilityIntersectionObserver } from '@/shared/ui/utility/intersection-observer';
import { UiSkeleton } from '@/shared/ui/skeleton';
import { MediaCarouselNavButtons } from '@/features/media/carousel-nav-btns';
import { ProductSwiper } from '@/features/product/products-swiper';

const productSwiperRef = ref<Array<InstanceType<typeof ProductSwiper>>>([]);
const navigationProps = ref<(NavigationOptions & { id: string })[]>([]);

const isFirstTimeLoadTabs = computed(
  () => isLoading.value && !tabs.value[0]?.products.length,
);

async function init() {
  const tabs = await getTabsAndFirstProducts(productSwiperRef);

  if (tabs?.length) {
    tabs.forEach((tab) => {
      navigationProps.value.push({
        id: tab.id,
        nextEl: null,
        prevEl: null,
      });
    });
  }
}

const isReadyNavButtons = computed(() => {
  if (!navigationProps.value.length) {
    return false;
  }

  const nav1 = navigationProps.value[0];

  if (!nav1) {
    return false;
  }

  return nav1.nextEl && nav1.prevEl;
});

function getNavProps(tabId: string) {
  return navigationProps.value.find((tab) => tab.id === tabId);
}

function onChangeTab(index: number) {
  onChangeActiveTab(index, productSwiperRef);
}

const {
  tabs,
  activeIndexTab,
  currentTab,
  isLoading,
  onChangeActiveTab,
  onChangeActiveSwiperIndex,
  getTabsAndFirstProducts,
} = useAdProducts();

const { b } = useStyle('home-medicines');
</script>

<style scoped lang="scss">
$block: 'home-medicines';

.#{$block} {
  padding: 0 16px;

  @include tablet {
    padding: 0;
  }

  &__head {
    @include tablet {
      margin-top: 20px;
    }

    @include desktop {
      margin-top: 41px;
    }
  }

  &__title {
    @include fontMedH3Little;
    line-height: 30px;

    @include tablet {
      @include fontMedH2;
      line-height: 30px;
    }

    @include small-desktop {
      @include fontMedH1;
      line-height: normal;
    }
  }

  &__skeleton {
    margin-top: 12px;

    @include small-desktop {
      margin-top: 20px;
    }
  }

  &__medicines {
    position: relative;
    min-height: 80px;

    @include small-desktop {
      min-height: 380px;
    }
  }

  &__spinner {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: color(white-light, 0.5);
    color: color(primary);
    z-index: 2;
  }

  &__categories {
    display: flex;
    gap: 30px;

    @include desktop {
      gap: 80px;
    }
  }
  &__categories-block {
    overflow: hidden;
  }
}
</style>
