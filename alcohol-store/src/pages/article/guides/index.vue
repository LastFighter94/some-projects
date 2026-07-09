<template>
  <UiContainer>
    <div :class="b()">
      <p :class="b('title')">Гиды по напиткам</p>
      <ArticleCategories :categories="serverArticleCategories ?? []" />
      <ArticleDrinkType />
      <ArticlePickRecipes v-if="pickRecipes" />

      <ArticleProductsFlexBlock :articles="[mainArticle, ...sideArticles]" />

      <div :class="b('products-block')">
        <ArticleCardItem
          v-for="(item, index) in 12"
          :key="index"
          :item="{
            title: 'title',
            categoryName: 'Название категории',
            img: null,
            date: '20-20-20',
            previewContent: null,
            link: { name: routerName.ARTICLE_SUBVISION },
          }"
        />
      </div>

      <EventsBlock />
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { UiContainer } from '~/shared/ui/blocks/container';
import { ArticleCategories } from '~/pages/article/components/categories';
import { ArticleDrinkType } from '~/pages/article/components/drink-type';
import { ArticleProductsFlexBlock } from '~/pages/article/components/flex-block';
import {
  mainArticle,
  sideArticles,
} from '~/pages/article/components/widget/model';
import { ArticleCardItem } from '~/pages/article/components/card';
import { EventsBlock } from '~/features/events-block';
import { ArticlePickRecipes } from '~/pages/article/components/pick-recipes';
import { useStyle } from '~/shared/lib/style';
import { routerName } from '~/router';
import { articleApi } from '~/entities/article';

const pickRecipes = false;

const { b } = useStyle('guide');

const { data: serverArticleCategories } = await useAsyncData(
  'get-article-categories',
  () => articleApi.getCategories(),
);
</script>

<style scoped lang="scss">
$block: 'guide';

.#{$block} {
  &__title {
    color: color(dark-violet);
    font-size: 28px;
    font-weight: 700;
    line-height: 120%;

    @include small-desktop {
      font-size: 40px;
      line-height: 130%;
    }
  }

  &__products-block {
    margin-top: 32px;
    display: flex;
    flex-wrap: wrap;
    gap: 20px;

    @include small-desktop {
      margin-top: 40px;
      row-gap: 28px;
    }
  }
}
</style>
