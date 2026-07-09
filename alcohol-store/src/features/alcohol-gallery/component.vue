<template>
  <div :class="[b(), `profile-alcohol-collection--${variant}`]">
    <div :class="b('top')">
      <p :class="b('title')">
        {{ name }}
        <span v-if="count" :class="b('count')">{{ products.length }}</span>
      </p>
      <p v-if="variant === 'secondary'" :class="b('count-mobile')">
        {{ products.length }} товара
      </p>
    </div>

    <div :class="b('gallery')">
      <div
        v-for="item in visibleProducts"
        :key="item.id"
        :class="b('image-container')"
      >
        <img :class="b('image')" :src="item.imageUrl" alt="image" />
      </div>

      <div
        v-if="
          (!showAll && products.length > maxVisibleProductsCount) ||
          (variant !== 'secondary' && isPseudoMobile())
        "
        :class="b('items-count')"
        @click="toggleShowAll"
      >
        +{{ products.length - maxVisibleProductsCount }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useStyle } from '~/shared/lib/style';
import type {
  IAlcoholGallery,
  alcoholGalleryTypes,
} from '~/features/alcohol-gallery/model';
import { isPseudoMobile } from '~/shared/lib/browser';

const props = withDefaults(
  defineProps<{
    variant?: alcoholGalleryTypes;
    name?: string;
    products: IAlcoholGallery[];
    maxVisibleProductsCount: number;
    count?: boolean;
  }>(),
  {
    variant: 'default',
    count: false,
    name: undefined,
  },
);

const showAll = ref(false);

const toggleShowAll = () => {
  showAll.value = true;
};

const visibleProducts = computed(() => {
  const maxCount =
    (props.variant === 'secondary' && isPseudoMobile() ? 1 : null) ||
    props.maxVisibleProductsCount;

  return showAll.value ? props.products : props.products.slice(0, maxCount);
});

const { b } = useStyle('profile-alcohol-collection');
</script>

<style scoped lang="scss">
$block: 'profile-alcohol-collection';

.#{$block} {
  &__title {
    position: relative;
    width: max-content;
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 500;
    line-height: 140%;
    letter-spacing: 0.16px;
  }

  &__count {
    display: none;

    @include small-desktop {
      display: block;
      position: absolute;
      top: 0;
      right: -10px;
      color: color(dark-grey);
      font-size: 12px;
      font-weight: 500;
      line-height: 130%;
    }
  }

  &__gallery {
    max-width: 465px;
    margin-top: 12px;
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  &__image-container {
    padding: 6px 8px;
    border-radius: 8px;
    background-color: color(white);
    width: 64px;
    height: 62px;
  }

  &__image {
    width: 48px;
    height: 48px;
  }

  &__items-count {
    width: 44px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 8px;
    background-color: color(ghost-lavender);
    color: color(amethyst-purple);
    font-size: 14px;
    font-weight: 600;
    line-height: 130%;
    cursor: pointer;
  }
}

.#{$block}--primary {
  .#{$block}__image-container {
    width: 57px;
    height: 62px;

    @include small-desktop {
      width: 84px;
      height: 84px;
    }
  }

  .#{$block}__image {
    width: 55px;
    height: 55px;

    @include small-desktop {
      width: 74px;
      height: 74px;
    }
  }

  .#{$block}__items-count {
    width: 48px;
    height: 62px;

    @include small-desktop {
      width: 61px;
      height: 84px;
    }
  }
}

.#{$block}--secondary {
  padding: 16px;
  width: max-content;
  background-color: color(light-grey);
  border-radius: 16px;
  display: flex;
  flex-direction: row-reverse;
  align-items: center;
  gap: 10px;

  @include small-desktop {
    flex-direction: column;
    align-items: start;
    gap: 12px;
  }

  .#{$block}__image-container {
    &:nth-of-type(2) {
      display: none;

      @include small-desktop {
        display: block;
      }
    }
  }

  .#{$block}__title {
    order: 2;
  }

  .#{$block}__count-mobile {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 130%;

    @include small-desktop {
      display: none;
    }
  }

  .#{$block}__gallery {
    margin-top: 0;
  }

  .#{$block}__items-count {
    width: 56px;
  }
}
</style>
