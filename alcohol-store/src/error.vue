<template>
  <NuxtLayout hidden-seo-block>
    <UiContainer>
      <div v-if="error?.statusCode" :class="b(true)">
        <!--        <div v-if="errorsList[error.statusCode]" :class="b('container')">-->
        <div :class="b('container')">
          <SvgIcon :name="'notFoundPage'" />

          <span :class="b('error-title')">Страница не найдена</span>
          <!--          <div :class="b('status-code')">-->
          <!--            {{ error.statusCode }}-->
          <!--          </div>-->

          <!--          <h2 :class="b('title')">-->
          <!--            {{ errorsList[error.statusCode.toString()].title }}-->
          <!--          </h2>-->
          <!--          <p :class="b('description')">-->
          <!--            {{ errorsList[error.statusCode.toString()].desc }}-->
          <!--          </p>-->

          <span :class="b('error-description')">
            К сожалению, такой страницы не существует. Перейдите на главную,
            воспользуйтесь поиском или посмотрите подборку популярных категорий.
          </span>
        </div>

        <!--        <div v-else>-->
        <!--          <h2 :class="b('title')">{{ error.statusCode }}</h2>-->
        <!--          <p :class="b('description')">-->
        <!--            Возможно, вы воспользовались недействительной ссылкой или страница-->
        <!--            была удалена.-->
        <!--          </p>-->
        <!--        </div>-->

        <UiButton
          :size="BtnSizes['52px']"
          name="Перейти на главную"
          @click="routeToMainPage"
        />
      </div>

      <MainTopSection
        :name="'Популярные категории'"
        :class="b('popular-cats')"
      />

      <MainCatalogGrid :items="errorItemsData" />

      <ProductsBlock
        v-if="isMounted"
        :id="5"
        :name="adPlacementsKeys.bestSellers"
        :products="addPlacementInfo[adPlacementsKeys.bestSellers] ?? []"
        :options="options"
        :button-text="watchAllProducts"
      />
    </UiContainer>
  </NuxtLayout>
</template>

<script setup lang="ts">
import { navigateTo } from 'nuxt/app';
import { ref } from 'vue';
import { UiContainer } from '~/shared/ui/blocks/container';
import { routerName } from '@/router';
import { useStyle } from '@/shared/lib/style';
import { adPlacementsKeys } from '~/pages/product-catalog-category/models.ts';
import { options } from '~/pages/home/model.ts';
import { ProductsBlock } from '~/features//products-block';
import { type PlacementTabFromServer } from '~/entities/ad-placement/model';
import { adPlacementApi } from '~/entities/ad-placement';
import { productApi } from '~/entities/product';
import { type ProductSearchDto } from '~/entities/product/model/server-model.ts';
import { MainCatalogGrid } from '~/features/main-catalog-grid';
import { MainTopSection } from '~/pages/home/components/main-top-section';
import { SvgIcon } from '~/shared/ui/svg';
import { BtnSizes } from '~/shared/ui/ui-button/button/model.ts';
import { UiButton } from '~/shared/ui/ui-button/button';
import wineWhite from '~/assets/images/grid-catalog/wine-white.png';
import wineRed from '~/assets/images/grid-catalog/wine-red.png';
import wineSparking from '~/assets/images/grid-catalog/wine-sparking.png';
import whiskey from '~/assets/images/grid-catalog/wiskey.png';
import cognacImg from '~/assets/images/grid-catalog/cognac.png';
import vodka from '~/assets/images/grid-catalog/vodka.png';
import rom from '~/assets/images/grid-catalog/rom.png';
import gin from '~/assets/images/grid-catalog/gin.png';

const isMounted = ref(false);
const addPlacementInfo = ref<Record<string, ProductSearchDto[] | null>>({});
const watchAllProducts = 'Смотреть все товары';

await useAsyncData('getAddPlacements', async () => {
  const tabList: PlacementTabFromServer[] | null =
    await adPlacementApi.getTabs();

  if (tabList) {
    const promises = tabList.map(async (i) => {
      if (i.title !== adPlacementsKeys.bestSellers)
        return { title: '', items: null };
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

  // возвращаются только товары в наличии
});

const error = useError() as Object as { statusCode: keyof typeof errorsList };

interface ErrorList {
  [key: string]: {
    title: string;
    desc: string;
    icon: string;
  };
}

interface IErrorItemsData {
  name: string;
  href: string;
  backgroundImage: string;
}

const errorsList: ErrorList = {
  '404': {
    title: 'title 404',
    desc: 'description 404',
    icon: 'ICON_404',
  },
  '500': {
    title: 'title 500',
    desc: 'description 500',
    icon: 'ICON_500',
  },
};

const errorItemsData: IErrorItemsData[] = [
  {
    name: 'Вино белое',
    href: '#',
    backgroundImage: wineWhite,
  },
  {
    name: 'Вино красное',
    href: '#',
    backgroundImage: wineRed,
  },
  {
    name: 'Игристое вино',
    href: '#',
    backgroundImage: wineSparking,
  },
  {
    name: 'Виски',
    href: '#',
    backgroundImage: whiskey,
  },
  {
    name: 'Коньяк',
    href: '#',
    backgroundImage: cognacImg,
  },
  {
    name: 'Водка',
    href: '#',
    backgroundImage: vodka,
  },
  {
    name: 'Ром',
    href: '#',
    backgroundImage: rom,
  },
  {
    name: 'Джин',
    href: '#',
    backgroundImage: gin,
  },
];

const routeToMainPage = () => {
  navigateTo({ name: routerName.INDEX });
};

const { b } = useStyle('error-layout');
</script>

<style scoped lang="scss">
$block: 'error-layout';

.#{$block} {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 24px;

  @include tablet {
    padding-top: 80px;
  }

  &__container {
    width: 395px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  &__error-title {
    font-size: 28px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%; /* 33.6px */
    font-family: Manrope, serif;
    color: color('text-pr');
    text-align: center;
    margin-bottom: 12px;

    @include tablet {
      font-size: 40px;
      font-style: normal;
      font-weight: 700;
      line-height: 130%; /* 52px */
    }
  }

  &__error-description {
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 19.6px */
    font-family: Manrope, serif;
    color: color('text-pr');
    text-align: center;
    letter-spacing: 0.16px;
    margin-bottom: 28px;

    @include tablet {
      font-size: 16px;
      font-style: normal;
      font-weight: 500;
      line-height: 140%; /* 22.4px */
    }
  }

  &__status-code {
    text-align: center;
  }

  &__title {
    text-align: center;
    margin-bottom: 16px;

    @include tablet {
    }
  }

  &__description {
    text-align: center;
    margin-bottom: 16px;
    padding: 0 12%;

    @include tablet {
      padding: 0;
    }
  }

  &__popular-cats {
    margin-bottom: 10px;

    @include tablet {
      margin-bottom: 14px;
    }
  }
}
</style>
