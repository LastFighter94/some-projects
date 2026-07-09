<template>
  <UiContainer>
    <div :class="b()">
      <slot name="image"></slot>

      <span :class="b('title')">
        <slot name="top" />
      </span>

      <div :class="b('holiday-text-info')">
        <slot name="content" />
      </div>

      <CalculatorBanner :class="b('margin-top-banner')" />

      <div :class="b('margin-top-banner')">Grid с продуктами</div>

      <StepsInfo :class="b('margin-top-banner')" />

      <div :class="b('margin-top-banner')">
        <span :class="b('title', { 'margin-bottom': true })"
          >Другие мероприятия</span
        >

        <OtherSlider :id="1" :items="items" />
      </div>

      <PopularBrands :brand="brand" />

      <ArticlesBlock
        :id="8"
        name="Статьи"
        :options="['Все', 'Коктейли', 'Советы', 'Обзоры', 'Гиды по напиткам']"
        :button-text="'Смотреть все статьи'"
        :items="articles || []"
      />
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAsyncData } from 'nuxt/app';
import { UiContainer } from '~/shared/ui/blocks/container';
import { useStyle } from '~/shared/lib/style';
import { CalculatorBanner } from '~/pages/alcohol-for-holidays/components/calculator-banner';
import { StepsInfo } from '~/pages/alcohol-for-holidays/components/steps-info';
import { ArticlesBlock } from '~/features/articles-block';
import { PopularBrands } from '~/pages/home/components/popular-brands';
import { OtherSlider } from '~/features/slider/other-slider';
import { type IOtherSlideData } from '~/features/slider/other-slider/model.ts';
import holidaysOne from '@/assets/images/main/birthday.webp';
import holidaysTwo from '@/assets/images/main/wedding-thumb.webp';
import holidaysThree from '@/assets/images/main/new-year.webp';
import holidaysFour from '@/assets/images/main/corporate.png';
import { type ArticleItemData } from '~/entities/article/model';
import { articleApi } from '~/entities/article';
import { MAX_NUM_ARTICLES_IN_SLIDER } from '~/shared/config';
import { type BannerFromServer } from '~/entities/banner/model';
import { bannerApi } from '~/entities/banner';

const articles = ref<ArticleItemData[]>([]);
const brand = ref<BannerFromServer[]>([]);

const items: IOtherSlideData[] = [
  {
    text: 'День рождения',
    bgImage: holidaysOne,
  },
  {
    text: 'Свадьба',
    bgImage: holidaysTwo,
  },
  {
    text: 'Новый год',
    bgImage: holidaysThree,
  },
  {
    text: 'Корпоратив',
    bgImage: holidaysFour,
  },
];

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

await initBrand();
await initArticle();

const { b } = useStyle('alcohol-for-holidays-block-birthday');
</script>

<style scoped lang="scss">
$block: 'alcohol-for-holidays-block-birthday';

.#{$block} {
  font-family: Manrope, serif;
  display: flex;
  flex-direction: column;

  &__title {
    font-size: 24px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 28.8px */
    color: color('text-pr');
    margin-bottom: 12px;
    width: 80%;
    display: block;

    @include tablet {
      font-size: 40px;
      line-height: 130%; /* 52px */
      margin-bottom: 16px;
      width: 100%;
    }

    &--margin-bottom {
      margin-bottom: 20px;
    }
  }

  &__holiday-text-info {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  &__margin-top-banner {
    margin-top: 20px;

    @include tablet {
      margin-top: 80px;
    }
  }
}
</style>
