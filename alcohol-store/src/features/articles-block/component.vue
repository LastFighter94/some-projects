<template>
  <div :class="b()">
    <SliderWrapper :options="options" :name="name" :button-text="buttonText">
      <ArticlesSlider
        :id="id"
        :items="items || []"
        :has-badge="hasBadge"
        :badge-text="badgeText"
      />
    </SliderWrapper>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { SliderWrapper } from '~/features/slider/slider-wrapper';
import { ArticlesSlider } from '~/features/slider/articles-slider';
import articleOne from '~/assets/images/main/articles/article-one.png';
import articleTwo from '~/assets/images/main/articles/article-two.png';
import articleThree from '~/assets/images/main/articles/article-three.png';
import articleFour from '~/assets/images/main/articles/article-four.png';
import { type IArticleSliderData } from '~/features/slider/articles-slider/model';
import { type ArticleItemData } from '~/entities/article/model';

const { b } = useStyle('articles-block');

const props = withDefaults(
  defineProps<{
    name: string;
    id: number;
    buttonText: string;
    options?: string[];
    items?: ArticleItemData[];
    hasBadge?: boolean;
    badgeText?: string;
  }>(),
  {
    hasBadge: false,
  },
);

const articles: IArticleSliderData[] = [
  {
    headText: 'Советы',
    bottomText: 'В путешествие по красивым российским виноградникам',
    bgImage: articleOne,
  },
  {
    headText: 'Коктейли',
    bottomText: 'Рецепт Мокито с водкой',
    bgImage: articleTwo,
  },
  {
    headText: 'Обзоры',
    bottomText: 'Что пьют Киркоров и Басков в клипе',
    bgImage: articleThree,
  },
  {
    headText: 'Гиды по напиткам',
    bottomText: 'Рецепты коктейлей с игристым вином - идеально к лету',
    bgImage: articleFour,
  },
];
</script>

<style lang="scss">
$block: 'articles-block';

.#{$block} {
}
</style>
