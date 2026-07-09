<template>
  <div
    :class="b(true, { 'checkout-recommended-poster': !!isCheckoutRecommended })"
  >
    <div v-if="recipe" :class="b('recipe-chip')">
      <ProductChip :data="recipe" />
    </div>

    <div :class="b('header')">
      <div :class="b('chip-line')">
        <template v-if="chips && !hiddenChips">
          <ProductChip v-for="chip in chips" :key="chip.code" :data="chip" />
        </template>
      </div>

      <UiIcon
        v-if="canDelete"
        :name="IconName.CROSS"
        width="24"
        height="24"
        :class="b('delete')"
        @click="onClickDelete(link as RouteLocationRaw)"
      />

      <FavoriteButton
        v-if="!canDelete && !isCheckoutRecommended"
        :url="url"
        :data-for-analytics="dataForAnalytics"
        hide-label
        :class="b('favorite')"
      />
    </div>
    <div :class="b('link', { active: !!link })" @click="openProduct">
      <ProductImage :poster="poster" :size="size" :class="b('img')" />
    </div>
    <ProductChipBonus v-if="bonus" :class="b('bonus')" :value="bonus" />
  </div>
</template>

<script setup lang="ts">
import { navigateTo } from 'nuxt/app';
import { RouteLocationRaw, RouteLocationNamedRaw } from 'vue-router';
import { useStyle } from '@/shared/lib/style.ts';
import { ProductCardPosterProps, ProductCardBodyProps } from '../../model.ts';
import { ProductChip } from '@/features/product/chip';
import { ProductChipBonus } from '@/features/product/chip-bonus';
import { FavoriteButton } from '@/features/product/favorite-button';
import {
  ProductImageDefaultProps,
  ProductImage,
} from '@/features/product/card/shared/image';
import { UiIcon, IconName } from '@/shared/ui/icon';
import { GtmEventForCart } from '@/features/analytics/gtm';

const openProduct = () => {
  if (props.link) {
    emit('click-on-link');
    navigateTo(props.link);
  }
};

function onClickDelete(link: RouteLocationRaw) {
  const url = (link as RouteLocationNamedRaw)?.params?.id;

  emit('delete', url);
}

const emit = defineEmits(['delete', 'click-on-link']);

const props = withDefaults(
  defineProps<
    ProductCardPosterProps &
      Pick<ProductCardBodyProps, 'chips'> & {
        dataForAnalytics?: GtmEventForCart;
        hiddenChips?: Boolean;
        isCheckoutRecommended?: Boolean;
      }
  >(),
  {
    ...ProductImageDefaultProps,
  },
);

const url = computed(() => {
  return (props.link as RouteLocationNamedRaw)?.params?.id as string;
});

const { b } = useStyle('product-card-poster');
</script>

<style scoped lang="scss">
$block: product-card-poster;

.#{$block}--checkout-recommended-poster {
  .#{$block}__img {
    max-height: 80px !important;
  }
}

.#{$block} {
  position: relative;

  &__recipe-chip {
    position: absolute;
    bottom: 0;
    left: 0;
  }
  &__bonus {
    position: absolute;
    bottom: 0;
    right: 0;
  }
  &__header {
    width: 100%;
    display: flex;
    justify-content: space-between;
    gap: 2px;
  }
  &__chip-line {
    display: flex;
    align-items: center;
    flex-flow: row wrap;
    gap: 4px;
  }
  &__favorite {
    min-width: 28px;
    height: 28px;
    margin-top: -3px;
  }
  &__img {
    display: block;
    margin: auto;
  }
  &__link {
    &--active {
      cursor: pointer;
    }
  }

  &__delete {
    cursor: pointer;
    color: color('grey-silver');

    &:hover {
      color: color('black-dark');
    }
  }
}

.#{$block}--theme--366 {
  padding-top: 24px;
  margin: 0 0 16px;

  @include small-desktop {
    padding-bottom: 10px;
    margin: 0 7px 6px 8px;
  }

  .#{$block} {
    &__header {
      position: absolute;
      top: 14px;
      left: 0;
    }
    &__img {
      max-width: 104px;
      height: 104px;

      @include small-desktop {
        max-width: 152px;
        height: 152px;
      }
    }
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__header {
      position: absolute;
      top: -14px;
      left: 0;
    }
    &__img {
      max-width: 100%;
      height: 150px;
    }
  }
}
</style>
