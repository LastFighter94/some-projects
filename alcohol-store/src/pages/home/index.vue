<template>
  <UiContainer with-paddings>
    <MainBannerSlider :main-slider="mainSlider" />

    <MainCatalogGrid :items="catalogItemsData" />

    <ProductsBlock
      v-if="isMounted"
      :id="2"
      :name="adPlacementsKeys.greatDeals"
      :products="addPlacementInfo[adPlacementsKeys.greatDeals] ?? []"
      :button-text="watchAllProducts"
    />

    <HolidaysBlock />

    <ProductsBlock
      v-if="isMounted"
      :id="3"
      :with-image="true"
      :name="adPlacementsKeys.uniquePositions"
      :products="addPlacementInfo[adPlacementsKeys.uniquePositions] ?? []"
      :button-text="watchAllProducts"
      :dirty-hack-id="1"
    />

    <BenefitsBlock :id="4" />

    <ProductsBlock
      v-if="isMounted"
      :id="5"
      :name="adPlacementsKeys.bestSellers"
      :products="addPlacementInfo[adPlacementsKeys.bestSellers] ?? []"
      :options="options"
      :button-text="watchAllProducts"
    />

    <CollectionsBlock />

    <ProductsBlock
      v-if="isMounted"
      :id="6"
      :name="adPlacementsKeys.wineStreetRecommendations"
      :products="
        addPlacementInfo[adPlacementsKeys.wineStreetRecommendations] ?? []
      "
      :with-image="true"
      :options="options"
      :button-text="watchAllProducts"
    />

    <PopularBrands :brand="brand" />

    <ProductsBlock
      v-if="isMounted"
      :id="7"
      :name="adPlacementsKeys.whiteWinesForFish"
      :products="addPlacementInfo[adPlacementsKeys.whiteWinesForFish] ?? []"
      :options="['Все', 'Испания', 'Франция', 'Португалия', 'Новая Зеландия']"
      :button-text="watchAllProducts"
    />

    <ArticlesBlock
      :id="8"
      name="Статьи"
      :options="['Все', 'Коктейли', 'Советы', 'Обзоры', 'Гиды по напиткам']"
      :button-text="'Смотреть все статьи'"
      :items="articles || []"
      has-badge
    />

    <ProductsBlock
      v-if="isMounted"
      :id="9"
      :name="adPlacementsKeys.premium"
      :products="addPlacementInfo[adPlacementsKeys.premium] ?? []"
      :options="options"
      :button-text="watchAllProducts"
    />

    <MapsBlock :markers="serverData || []" />

    <FeedbackBlock :id="10" :name="'Отзывы'" />

    <FaqBlock :name="'Вопросы и ответы'" :button-text="'Смотреть все ответы'" />

    <EventsBlock />
  </UiContainer>

  <ModalDialog
    v-model:show="isModalOpened"
    :view="ModalDialogViews.SECONDARY"
    transparent-background
    max-width="500px"
  >
    <template #content>
      <AgeVerificationModal
        @submit="isModalOpened = false"
        @cancel="isModalOpened = false"
      />
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { useAsyncData } from 'nuxt/app';
import { ref, computed } from 'vue';
import { catalogItemsData, options } from '~/pages/home/model';
import { MainBannerSlider } from '~/pages/home/components/main-banner-slider';
import { MainCatalogGrid } from '~/features/main-catalog-grid';
import { UiContainer } from '~/shared/ui/blocks/container';
import { HolidaysBlock } from '~/pages/home/components/holidays-block';
import { BenefitsBlock } from '~/pages/home/components/benefits-block';
import { CollectionsBlock } from '~/pages/home/components/collections-block';
import { PopularBrands } from '~/pages/home/components/popular-brands';
import { ArticlesBlock } from '~/features/articles-block';
import { MapsBlock } from '~/pages/home/components/maps-block';
import { FeedbackBlock } from '~/pages/home/components/feedback-block';
import { FaqBlock } from '~/features/faq-block';
import { EventsBlock } from '~/features/events-block';
import { ProductsBlock } from '~/features/products-block';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { AgeVerificationModal } from '~/pages/home/components/age-verification-modal';
import { adPlacementApi } from '~/entities/ad-placement';
import { type PlacementTabFromServer } from '~/entities/ad-placement/model';
import type { ProductSearchDto } from '~/entities/product/model/server-model.ts';
import { productApi } from '~/entities/product';
import { adPlacementsKeys } from '~/pages/product-catalog-category/models.ts';
import { bannerApi } from '~/entities/banner';
import {
  type BannerFromServer,
  type BannerSection,
  BannerSlotCode,
} from '~/entities/banner/model';
import { type ILocalStore } from '~/entities/stores/model';
import { storesApi } from '~/entities/stores';
import { mapLocalStoresToStoreData } from '~/entities/stores/model/mappers';
import { articleApi } from '~/entities/article';
import { MAX_NUM_ARTICLES_IN_SLIDER } from '~/shared/config';
import { type ArticleItemData } from '~/entities/article/model';

const watchAllProducts = 'Смотреть все товары';
const isModalOpened = ref(false);
const isMounted = ref(false);
const mainSlider = ref<BannerSection[]>([]);
const articles = ref<ArticleItemData[]>([]);
const brand = ref<BannerFromServer[]>([]);

const addPlacementInfo = ref<Record<string, ProductSearchDto[] | null>>({});

async function initBanner() {
  const q = (q: string | BannerSlotCode) =>
    bannerApi.getList({ page: 1, size: 30, q });

  const { data } = await useAsyncData('getBannerListForMainPage', () =>
    q('1234567'),
  );

  const serverData = data.value?.list;

  if (serverData?.length) {
    mainSlider.value = serverData;
  }
}

async function initBrand() {
  const { data } = await useAsyncData('getManufactureListForMainPage', () =>
    bannerApi.getList({
      page: 1,
      size: 30,
      q: 'test-brand-code',
    }),
  );

  const serverData = data.value;

  if (serverData?.list.length) {
    brand.value = serverData.list;
  }
}

async function initArticle() {
  const { data } = await useAsyncData('getArticleListForMainPage', () =>
    articleApi.getList({
      page: 1,
      size: MAX_NUM_ARTICLES_IN_SLIDER,
    }),
  );
  const serverData = data.value;

  if (serverData) {
    articles.value = serverData.list;
  }
}

await initBanner();
await initBrand();
await initArticle();

const { data } = await useAsyncData<ILocalStore[]>('getStores', () =>
  storesApi.getStores(),
);

const serverData = computed(() => mapLocalStoresToStoreData(data.value));

await useAsyncData('getHomeAddPlacements', async () => {
  isModalOpened.value = true;

  const tabList: PlacementTabFromServer[] | null =
    await adPlacementApi.getTabs();

  if (tabList) {
    const promises = tabList.map(async (i) => {
      const items = await productApi.getProductsByIds(i.productIds);
      return {
        title: i.title,
        items,
      };
    });
    const results = await Promise.all(promises);

    results.forEach(({ title, items }) => {
      addPlacementInfo.value[title] = items;
    });
  }

  isMounted.value = true;

  // eslint-disable-next-line no-console
  console.log(addPlacementInfo);

  // возвращаются только товары в наличии
});

</script>

<style lang="scss"></style>
