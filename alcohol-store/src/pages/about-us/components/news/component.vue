<template>
  <div :class="b()">
    <p :class="b('title')">Новости</p>
    <ArticlesSlider :id="items.length" :items="items" />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { ArticlesSlider } from '~/features/slider/articles-slider';
import { type NewsItemData } from '~/entities/news/model';

const props = defineProps<{
  items: NewsItemData[];
}>();

const { b } = useStyle('about-us-news');
</script>

<style scoped lang="scss">
$block: 'about-us-news';

.#{$block} {
  margin-top: 40px;

  @include small-desktop {
    margin-top: 80px;
  }

  &__title {
    color: color(dark-violet);
    font-size: 24px;
    line-height: 120%;
    margin-bottom: 24px;

    @include small-desktop {
      font-size: 36px;
      font-style: normal;
      font-weight: 700;
      line-height: 130%;
      margin-bottom: 28px;
    }
  }
}
</style>
