<template>
  <div :class="b()">
    <div :class="b('left')">
      <div v-if="articles[0].categoryName" :class="b('category-name')">
        {{ articles[0].categoryName }}
      </div>
      <MediaImage
        :class="b('left-image')"
        :file="articles[0].img"
        :size="ProductImageSizes.L"
      />
      <p :class="b('title')">
        <NuxtLink :class="b('no-underline-nuxt-link')" :to="articles[0].link"
          >{{ articles[0].title }}
        </NuxtLink>
      </p>
      <p :class="b('text')">{{ articles[0].date }}</p>
    </div>

    <div :class="b('right')">
      <div
        v-for="(item, index) in [articles[1], articles[2]]"
        :key="index"
        :class="b(index === 0 ? 'right-top' : 'right-bottom')"
      >
        <div v-if="item.categoryName" :class="b('category-name')">
          {{ item.categoryName }}
        </div>
        <MediaImage
          :class="b('right-image')"
          :file="item.img"
          :size="ProductImageSizes.L"
        />
        <div :class="b('description')">
          <p :class="b('title')">
            <NuxtLink :class="b('no-underline-nuxt-link')" :to="item.link">
              {{ item.title }}
            </NuxtLink>
          </p>
          <p :class="b('text')">{{ item.date }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import type { ArticleItemData } from '~/entities/article';
import { ProductImageSizes } from '~/features/product/card/shared/image';
import { MediaImage } from '~/features/media/image';

const { b } = useStyle('flex-block');

defineProps<{
  articles: ArticleItemData[];
}>();
</script>

<style scoped lang="scss">
$block: 'flex-block';

.#{$block} {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @include small-desktop {
    margin-top: 32px;
    flex-direction: row;
    gap: 20px;
  }

  &__left {
    cursor: pointer;
    position: relative;

    @include small-desktop {
      max-width: 900px;
      width: 100%;
      height: 351px;
    }

    @include hover {
      .#{$block}__left-image {
        filter: brightness(90%);
      }

      .#{$block}__title {
        color: color(amethyst-purple);
      }

      .#{$block}__no-underline-nuxt-link {
        color: color(amethyst-purple);
      }
    }
  }

  &__left-image {
    border-radius: 16px;
    max-width: 343px;
    width: 100%;
    height: 200px;
    object-fit: cover;
    transition: filter 0.25s ease;

    @include small-desktop {
      max-width: unset;
      width: 100%;
      height: 290px;
    }
  }

  &__right {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  &__right-top,
  &__right-bottom {
    position: relative;
    cursor: pointer;

    @include small-desktop {
      display: flex;
      gap: 20px;
    }

    @include hover {
      .#{$block}__right-image {
        filter: brightness(90%);
      }

      .#{$block}__title {
        color: color(amethyst-purple);
      }

      .#{$block}__no-underline-nuxt-link {
        color: color(amethyst-purple);
      }
    }
  }

  &__right-image {
    border-radius: 16px;
    max-width: 343px;
    width: 100%;
    height: 200px;
    object-fit: cover;
    transition: filter 0.25s ease;

    @include small-desktop {
      max-width: 214px;
      height: 166px;
    }
  }

  &__title {
    margin-top: 7px;
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 120%;
    transition: color 0.25s ease;

    @include small-desktop {
      margin-top: 12px;
      font-size: 20px;
      line-height: 130%;
    }
  }

  &__no-underline-nuxt-link {
    color: color(dark-violet);
    text-decoration: none;
  }

  &__text {
    margin-top: 8px;
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      margin-top: 5px;
      line-height: 130%;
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
}
</style>
