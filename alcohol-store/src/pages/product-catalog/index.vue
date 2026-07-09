<template>
  <div :class="b()">
    <UiContainer with-paddings>
      <HeadSection />

      <GridCatalogMain />

      <ProductsBlock
        :id="1"
        :name="'Вам может понравиться'"
        :products="products"
      />

      <ProductsBlock
        :id="2"
        :name="'Вы недавно смотрели'"
        :products="products"
      />

      <ArticlesBlock
        :id="3"
        :button-text="'Смотреть все статьи'"
        :name="'Статьи'"
        :options="['Все', 'Коктейли', 'Советы', 'Обзоры', 'Гиды по напиткам']"
        :items="articles || []"
      />

      <EventsBlock />
    </UiContainer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAsyncData } from 'nuxt/app';
import { UiContainer } from '~/shared/ui/blocks/container';
import { HeadSection } from '~/pages/product-catalog/components/head-section';
import { GridCatalogMain } from '~/pages/product-catalog/components/grid-catalog-main';

import { useStyle } from '~/shared/lib/style';
import { ArticlesBlock } from '~/features/articles-block';
import { EventsBlock } from '~/features/events-block';
import { ProductsBlock } from '~/features//products-block';
import type { Product } from '~/features/model.ts';
import { articleApi } from '~/entities/article';
import { MAX_NUM_ARTICLES_IN_SLIDER } from '~/shared/config';
import { type ArticleItemData } from '~/entities/article/model';

const products: Product[] = [
  {
    id: 1,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '#d35400',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 2,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#8e44ad',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 3,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '#16a085',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 4,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '#c0392b',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 5,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '#2980b9',
    hasDiscount: true,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 6,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#f39c12',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 7,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#f39c12',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 8,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#f39c12',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 9,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: true,
    color: '#2980b9',
    hasDiscount: true,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 10,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#f39c12',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 11,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#f39c12',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
  {
    id: 12,
    name: 'Виски шотландский «Chivas Regal 12 years old» в подарочной упаковке, 0.75 л, 1999',
    city: 'Шотландия, Спейсайд, Купажированный, Премиум, 0.75 л, 1999',
    available: false,
    color: '#f39c12',
    hasDiscount: false,
    url: '@/assets/images/testalcoimg1.png',
  },
];

const articles = ref<ArticleItemData[]>([]);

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

await initArticle();

const { b } = useStyle('product-catalog-product-catalog-block');
</script>

<style scoped lang="scss">
$block: 'product-catalog-product-catalog-block';

.#{$block} {
}
</style>
