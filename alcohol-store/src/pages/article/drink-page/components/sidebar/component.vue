<template>
  <div :class="b()">
    <div :class="b('top')">
      <p :class="b('share-text')" class="desktop">Поделиться статьей</p>
      <p :class="b('share-text')" class="mobile">Поделиться</p>
      <div :class="b('social-media')">
        <img
          v-for="image in sideBarImagesData"
          :key="image.id"
          :class="b('image')"
          :src="image.imageUrl"
          alt=""
        />
      </div>
    </div>

    <div :class="b('bottom')">
      <p :class="b('title')">Другие коктейли</p>
      <DrinkPageSidebarCardItem
        v-for="item in sidebarCardData"
        :key="item.id"
        :image-url="item.imageUrl"
        :title="item.title"
        :text="item.text"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  sideBarImagesData,
  sidebarCardData,
} from '~/pages/article/drink-page/components/sidebar/model';
import { DrinkPageSidebarCardItem } from '~/pages/article/drink-page/components/sidebar-card-item';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('drink-page-sidebar');
</script>

<style scoped lang="scss">
$block: 'drink-page-sidebar';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 20px;

  &__top {
    max-width: 440px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 12px 20px;
    border-radius: 16px;

    @include small-desktop {
      background-color: color(soft-violet);
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }
  }

  &__share-text {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
  }

  &__social-media {
    display: flex;
    gap: 6px;

    @include small-desktop {
      gap: 8px;
    }
  }

  &__image {
    width: 32px;
    height: 32px;
    cursor: pointer;
  }

  &__bottom {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 14px 16px;
    border-radius: 16px;
    background-color: color(soft-violet);

    @include small-desktop {
      padding: 16px 20px;
    }
  }

  &__title {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
    margin-bottom: 4px;

    @include small-desktop {
      margin-bottom: 8px;
    }
  }

  .desktop {
    display: none;

    @include small-desktop {
      display: block;
    }
  }

  .mobile {
    @include small-desktop {
      display: none;
    }
  }
}
</style>
