<template>
  <UiContainer>
    <div :class="b()">
      <DrinkPageHead :class="b('head')" />

      <div :class="b('wrapper')">
        <div :class="b('left')">
          <p :class="b('text')">
            Обожаете фрукты? Тогда обязательно попробуйте коктейль «Шампань»,
            отличающийся легкостью вкуса простотой приготовления.
          </p>
          <img :class="b('image')" :src="MainImage" alt="" />

          <DrinkPageIngredients :class="b('container')" />
          <DrinkPageInstruction :class="b('container')" />
        </div>

        <div :class="b('right')">
          <DrinkPageSidebar />
        </div>
      </div>

      <ProductsBlock
        :id="5"
        :class="b('cocktail-ingredients')"
        :name="'Ингредиенты для коктейля'"
        :products="products"
        :options="options"
        button-text=" Смотреть все товары"
      />

      <ArticlesBlock
        :id="8"
        :class="b('articles')"
        name="Другие интересные статьи"
        :button-text="''"
      />

      <ProductsBlock
        :id="1"
        :class="b('suggested')"
        name="Вам может понравиться"
        :products="products"
      />

      <EventsBlock />
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { UiContainer } from '~/shared/ui/blocks/container';

import { DrinkPageHead } from '~/pages/article/drink-page/components/head';
import { DrinkPageSidebar } from '~/pages/article/drink-page/components/sidebar';
import { DrinkPageIngredients } from '~/pages/article/drink-page/components/ingredients';
import { DrinkPageInstruction } from '~/pages/article/drink-page/components/Instructions';
import { ArticlesBlock } from '~/features/articles-block';
import { products } from '~/features/model';
import { ProductsBlock } from '~/features//products-block';
import { EventsBlock } from '~/features/events-block';
import MainImage from '~/assets/images/subdivision.png';
import { useStyle } from '~/shared/lib/style';

const options = ['Шампанское', 'Вишневый ликер', 'Апельсиновый ликер'];

const { b } = useStyle('drink-page');
</script>

<style scoped lang="scss">
$block: 'drink-page';

.#{$block} {
  &__breadcrumbs {
    margin-top: 12px;

    @include tablet {
      margin-top: 24px;
    }
  }

  &__head {
    margin-top: 20px;
    @include small-desktop {
      margin-top: 28px;
    }
  }

  &__image {
    margin-top: 12px;
    max-width: 343px;
    height: 250px;
    border-radius: 16px;

    @include small-desktop {
      margin-top: 24px;
      width: 100%;
      max-width: 805px;
      height: 460px;
    }
  }

  &__wrapper {
    @include small-desktop {
      display: flex;
      justify-content: space-between;
    }
  }

  &__left {
    @include small-desktop {
      max-width: 805px;
    }
  }

  &__text {
    margin-top: 20px;
    color: color(graphite);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      margin-top: 32px;
      font-size: 16px;
      letter-spacing: 0.16px;
    }
  }

  &__right {
    @include small-desktop {
      min-width: 440px;
    }
  }

  &__container {
    margin-top: 32px;

    @include small-desktop {
      margin-top: 50px;
    }
  }

  &__articles,
  &__suggested,
  &__cocktail-ingredients {
    margin-top: 40px;

    @include small-desktop {
      margin-top: 80px;
    }
  }
}
</style>
