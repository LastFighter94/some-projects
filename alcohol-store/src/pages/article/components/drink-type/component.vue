<template>
  <div :class="b()">
    <p :class="b('title')">Тип напитка</p>
    <div :class="b('gallery')">
      <DrinkTypeCardItem
        v-for="item in drinkTypesData"
        :key="item.id"
        :title="item.title"
        :image-url="item.imageUrl"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { DrinkTypeCardItem } from '~/pages/article/components/drink-type-card-item';
import { drinkTypesData } from '~/pages/article/components/drink-type/model';

import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('article-drink-type');
</script>

<style scoped lang="scss">
$block: 'article-drink-type';

.#{$block} {
  margin-top: 20px;
  @include small-desktop {
    margin-top: 28px;
  }

  &__title {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 120%;

    @include small-desktop {
      font-size: 18px;
      font-weight: 600;
      line-height: 140%;
    }
  }

  &__gallery {
    margin-top: 16px;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;

    @include small-desktop {
      margin-top: 12px;
    }
  }
}
</style>
