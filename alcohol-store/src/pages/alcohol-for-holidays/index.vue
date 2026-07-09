<template>
  <UiContainer>
    <template v-if="!isChildComponent">
      <div :class="b('header-page-block')">
        <div :class="b('header-page-block-text-section')">
          <h2>Алкоголь на мероприятия</h2>

          <span :class="b('desktop-banner-text')">
            Планируете важное событие или праздник и хотите, чтобы ваше
            мероприятие прошло на высшем уровне? Мы готовы помочь вам создать
            атмосферу уюта и праздника с помощью качественного алкоголя, который
            идеально дополнит любой праздник.
          </span>

          <span :class="b('mobile-banner-text')">
            Наш магазин имеет официальную лицензию на продажу алкогольной
            продукции. Мы гарантируем подлинность и высокое качество всех
            представленных товаров
          </span>
        </div>
      </div>

      <!-- Desktop версия -->
      <div :class="b('grid-container-desktop')">
        <div
          v-for="(item, index) in items"
          :key="index"
          :class="b('grid-container-desktop-wrapper')"
          :style="{ width: getItemStyle(items.length, index).width }"
          @click="navigateTo({ name: item.name })"
        >
          <div
            :class="b('grid-container-desktop-item')"
            :style="{
              height: getItemStyle(items.length, index).height,
              backgroundImage: `url(${item.imageUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }"
          />
          <div :class="b('grid-container-desktop-text')">
            {{ item.text }}
          </div>
        </div>
      </div>

      <!-- Mobile версия -->
      <div :class="b('grid-container-mobile')">
        <div
          v-for="(item, index) in items"
          :key="index"
          :class="b('grid-container-mobile-wrapper')"
          @click="navigateTo({ name: item.name })"
        >
          <div
            :class="b('grid-container-mobile-image')"
            :style="{
              backgroundImage: `url(${item.imageUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }"
          />
          <div :class="b('grid-container-mobile-text')">{{ item.text }}</div>
        </div>
      </div>

      <StepsInfo :class="b('margin-top-banner')" />

      <CalculatorBanner :class="b('margin-top-banner')" />

      <PopularBrands :brand="brand" />

      <ArticlesBlock
        :id="8"
        name="Статьи"
        :options="['Все', 'Коктейли', 'Советы', 'Обзоры', 'Гиды по напиткам']"
        :button-text="'Смотреть все статьи'"
        :items="articles || []"
      />

      <EventsBlock />
    </template>

    <NuxtPage v-else />
  </UiContainer>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAsyncData, navigateTo, useRoute } from 'nuxt/app';
import { UiContainer } from '~/shared/ui/blocks/container';
import { StepsInfo } from '~/pages/alcohol-for-holidays/components/steps-info';
import { useStyle } from '~/shared/lib/style';
import { routerName } from '~/router';
import holidaysOne from '@/assets/images/main/birthday.webp';
import holidaysTwo from '@/assets/images/main/wedding-thumb.webp';
import holidaysThree from '@/assets/images/main/new-year.webp';
import holidaysFour from '@/assets/images/main/corporate.png';
import { CalculatorBanner } from '~/pages/alcohol-for-holidays/components/calculator-banner';
import { ArticlesBlock } from '~/features/articles-block';
import { PopularBrands } from '~/pages/home/components/popular-brands';
import { EventsBlock } from '~/features/events-block';
import { type ArticleItemData } from '~/entities/article/model';
import { articleApi } from '~/entities/article';
import { MAX_NUM_ARTICLES_IN_SLIDER } from '~/shared/config';
import { type BannerFromServer } from '~/entities/banner/model';
import { bannerApi } from '~/entities/banner';

const articles = ref<ArticleItemData[]>([]);
const brand = ref<BannerFromServer[]>([]);

const items = [
  { imageUrl: holidaysOne, text: 'День рождения', name: routerName.BIRTHDAY },
  { imageUrl: holidaysTwo, text: 'Свадьба', name: routerName.WEDDING },
  { imageUrl: holidaysThree, text: 'Новый год', name: routerName.NEW_YEAR },
  { imageUrl: holidaysFour, text: 'Корпоратив', name: routerName.CORPORATE },
];

const route = useRoute();

const alcoholForHolidaysRouteNames = [
  routerName.WEDDING,
  routerName.BIRTHDAY,
  routerName.CORPORATE,
  routerName.NEW_YEAR,
];

const isChildComponent = computed(() => {
  return alcoholForHolidaysRouteNames.includes(route.name as routerName);
});

function getItemStyle(total: number, index: number) {
  const firstRowCount = Math.ceil(total / 2);
  const secondRowCount = total - firstRowCount;

  const rowIndex = index < firstRowCount ? 0 : 1;
  const rowLength = rowIndex === 0 ? firstRowCount : secondRowCount;

  return {
    width: `calc(${100 / rowLength}% - ${20 / rowLength}px)`,
    height: '280px', // фиксированная высота блока с фоном
  };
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

await initArticle();
await initBrand();

const { b } = useStyle('alcohol-for-holidays-block');
</script>

<style scoped lang="scss">
$block: 'alcohol-for-holidays-block';

.#{$block} {
  font-family: Manrope, serif;
  display: flex;
  flex-direction: column;

  &__header-page-block {
    display: flex;
    flex-direction: column;
    padding: 20px;
    background-color: color('light-grey');
    border-radius: 16px;
    margin-bottom: 32px;
    margin-top: 12px;
    height: 320px;
    justify-content: end;
    background-image: url('@/assets/images/main/alcohol-for-holidays-banner-lit.png');
    background-position: top right;
    background-size: auto 50%;
    background-repeat: no-repeat;

    @include small-tablet {
      background-size: auto 70%;
    }

    &-text-section {
      > h2 {
        font-size: 24px;
        font-style: normal;
        font-weight: 700;
        line-height: 120%; /* 28.8px */
        color: color('text-pr');
        margin-bottom: 12px;
        width: 80%;

        @include tablet {
          font-size: 40px;
          line-height: 130%; /* 52px */
          margin-bottom: 16px;
          width: 100%;
        }
      }

      > span {
        font-size: 14px;
        font-style: normal;
        font-weight: 500;
        line-height: 140%; /* 19.6px */
        color: color('dark-grey');

        @include tablet {
          letter-spacing: 0.16px;
        }
      }

      @include tablet {
        width: 565px;
      }
    }

    @include tablet {
      justify-content: start;
      padding: 40px;
      border-radius: 32px;
      margin-bottom: 60px;
      margin-top: 20px;
      height: 266px;
      background-image: url('@/assets/images/main/alcohol-for-holidays-banner-big.png');
      background-position: right;
      background-size: auto 100%;
      background-repeat: no-repeat;
    }
  }

  &__desktop-banner-text {
    display: none;

    @include tablet {
      display: block;
    }
  }

  &__mobile-banner-text {
    display: block;

    @include tablet {
      display: none;
    }
  }

  &__grid-container-desktop {
    display: none;
    flex-wrap: wrap;
    gap: 20px;

    @include tablet {
      display: flex;
    }

    &-wrapper {
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      transition: color 0.3s ease;

      &:hover {
        cursor: pointer;

        .#{$block}__grid-container-desktop-item {
          opacity: 1;
        }

        .#{$block}__grid-container-desktop-text {
          color: color('bluebell');
        }
      }
    }

    &-item {
      width: 100%;
      border-radius: 16px;
      opacity: 0.9;
      transition: opacity 0.3s ease;
    }

    &-text {
      margin-top: 10px;
      transition: color 0.3s ease;
      font-size: 20px;
      font-weight: 600;
      line-height: 130%;
      color: color('text-pr');
    }
  }

  &__grid-container-mobile {
    display: flex;
    flex-direction: column;
    gap: 20px;

    @include tablet {
      display: none;
    }

    &-wrapper {
      display: flex;
      flex-direction: column;

      &:hover {
        cursor: pointer;

        .#{$block}__grid-container-mobile-image {
          opacity: 1;
        }

        .#{$block}__grid-container-mobile-text {
          color: color('bluebell');
        }
      }
    }

    &-image {
      border-radius: 16px;
      width: 100%;
      height: 200px;
      margin-bottom: 10px;
      opacity: 0.9;
      transition: opacity 0.3s ease;
    }

    &-text {
      font-size: 16px;
      font-weight: 600;
      line-height: 120%;
      color: color('text-pr');
      transition: color 0.3s ease;
    }
  }

  &__margin-top-banner {
    margin-top: 20px;

    @include tablet {
      margin-top: 80px;
    }
  }
}
</style>
