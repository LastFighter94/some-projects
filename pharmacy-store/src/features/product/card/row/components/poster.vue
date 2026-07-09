<template>
  <div :class="b(true, { desktop: !!isDesktop })">
    <div v-if="recipe" :class="b('recipe-chip', true)">
      <ProductChip :type="ProductChipType.RECIPE" :data="recipe" />
    </div>

    <NuxtLink v-if="url" :to="url" @click="$emit('click-on-link')">
      <ProductImage :poster="poster" :size="size" :class="b('view')" />
    </NuxtLink>
    <ProductImage v-else :poster="poster" :size="size" :class="b('view')" />

    <ProductChipBonus
      v-if="bonus"
      :value="bonus"
      :class="b('bonus-chip', true)"
    />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style.ts';
import { ProductCardPosterProps } from '../../model.ts';
import { ProductChip, ProductChipType } from '@/features/product/chip';
import { ProductChipBonus } from '@/features/product/chip-bonus';
import { ProductImageDefaultProps } from '@/features/product/card/shared/image/model.ts';
import { ProductImage } from '@/features/product/card/shared/image';

const { b } = useStyle('product-card-poster');

/**
 * size=XS - 80x80 размер контейнера изображения
 * size=S - 150x150 размер контейнера изображения
 * size=M - 200x200 размер контейнера изображения
 * size=L - 350x350 размер контейнера изображения
 */
withDefaults(defineProps<ProductCardPosterProps>(), {
  ...ProductImageDefaultProps,
});
defineEmits(['click-on-link']);
</script>

<style scoped lang="scss">
@import '../desktop';

$block: product-card-poster;

.#{$block} {
  position: relative;
  display: flex;
  flex-direction: column;

  &--desktop {
    @include small-desktop {
      @include desktop-poster('product-card-poster');
    }
  }

  &__recipe-chip {
    align-self: flex-start;
    &--theme--gz {
      position: absolute;
      left: 0;
      bottom: 0;
    }
  }

  &__bonus-chip {
    &--theme--gz {
      position: absolute;
      bottom: 0;
      right: 0;
    }

    &--theme--366 {
      @include tablet {
        position: absolute;
        bottom: 0;
        left: 0;
      }
    }
  }
}
.#{$block}--theme--366 {
  align-items: flex-end;

  .#{$block} {
    &__view {
      width: 100%;
      height: auto;
      max-height: 150px;
    }
  }
}
.#{$block}--theme--gz {
  align-items: center;
}
</style>
