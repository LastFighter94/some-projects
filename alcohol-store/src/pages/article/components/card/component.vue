<template>
  <div :class="b()">
    <div :class="b('wrapper')">
      <div v-if="item.categoryName" :class="b('category-name')">
        {{ item.categoryName }}
      </div>
      <div :class="b('image-wrapper')">
        <MediaImage
          :class="b('image')"
          :file="item.img"
          :size="ProductImageSizes.L"
        />
      </div>
      <div :class="b('description')">
        <NuxtLink :class="b('title')" :to="item.link">
          {{ item.title }}
        </NuxtLink>
        <div
          v-if="item.previewContent"
          :class="b('text')"
          v-html="item.previewContent"
        />
        <p :class="b('date')">{{ item.date }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import type { ArticleItemData } from '~/entities/article';
import { MediaImage } from '~/features/media/image';
import { ProductImageSizes } from '~/features/product/card/shared/image';

defineProps<{
  item: ArticleItemData;
}>();

const { b } = useStyle('article-card-item');
</script>

<style scoped lang="scss">
$block: 'article-card-item';

.#{$block} {
  &__wrapper {
    display: flex;
    flex-direction: column;
    gap: 10px;
    cursor: pointer;
    position: relative;
    width: 100%;
    max-width: 400px;
    height: 100%;

    @include small-tablet {
      width: 400px;
    }

    @include small-desktop {
      gap: 16px;
      width: 440px;
    }

    @include desktop {
      max-width: 440px;
    }
  }

  &__category-name {
    position: absolute;
    top: 18px;
    left: 12px;
    background-color: color('white');
    color: color('amethyst-purple');
    font-size: 14px;
    font-style: normal;
    font-weight: 600;
    line-height: 130%; /* 18.2px */
    display: inline-flex;
    padding: 5px 10px;
    align-items: flex-start;
    border-radius: 8px;
    z-index: 1;
  }

  @include hover {
    .#{$block}__title {
      color: color(amethyst-purple);
    }
    .#{$block}__image {
      filter: brightness(90%);
    }
  }

  &__image-wrapper {
    height: 200px;
    border-radius: 16px;
    overflow: hidden;

    @include small-desktop {
      height: 264px;
    }
  }

  &__image {
    width: 100%;
    height: 100%;
    transition: filter 0.2s;
  }

  &__title {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 120%;
    transition: color 0.2s;
    text-decoration: none;
    display: block;
    height: 40px;

    @include small-desktop {
      font-size: 18px;
      line-height: 140%;
      height: 50px;
    }
  }

  &__text,
  &__date {
    max-width: 343px;
    margin-top: 6px;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    align-self: stretch;
    overflow: hidden;
    color: color(dark-grey);
    text-overflow: ellipsis;
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      -webkit-line-clamp: 3;
      line-height: 130%;
    }
  }

  &__date {
    margin-top: 8px;

    @include small-desktop {
      margin-top: 10px;
    }
  }
}
</style>
