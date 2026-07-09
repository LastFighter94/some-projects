<template>
  <div :class="b()">
    <div v-if="recipe" :class="b('recipe-chip')">
      <ProductChip :data="recipe" />
    </div>
    <div :class="b('header')">
      <div :class="b('chip-line')">
        <template v-if="chips">
          <ProductChip v-for="chip in chips" :key="chip.code" :data="chip" />
        </template>
      </div>
      <FavoriteButton :class="b('favorite')" />
    </div>

    <ProductImage :poster="poster" :size="size" />

    <ProductChipBonus v-if="bonus" :class="b('bonus')" :value="bonus" />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style.ts';
import { ProductCardPosterProps, ProductCardBodyProps } from '../../model.ts';
import { ProductChip } from '@/features/product/chip';
import { ProductChipBonus } from '@/features/product/chip-bonus';
import { FavoriteButton } from '@/features/product/favorite-button';
import {
  ProductImageDefaultProps,
  ProductImage,
} from '@/features/product/card/shared/image';

const { b } = useStyle('product-card-poster');

withDefaults(
  defineProps<ProductCardPosterProps & Pick<ProductCardBodyProps, 'chips'>>(),
  {
    ...ProductImageDefaultProps,
  },
);
</script>

<style scoped lang="scss">
.product-card-poster {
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
    position: absolute;
    top: -14px;
    left: 0;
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
    margin-top: -3px;
  }
}
</style>
