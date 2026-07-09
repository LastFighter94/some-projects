<template>
  <div :class="b({ desktop: !!isDesktop }, true)">
    <div v-if="chips?.length" :class="b('chip-line', true)">
      <ProductChip
        v-for="(chip, i) in chips"
        :key="(chip.code || 'chip') + i + title"
        :data="chip"
      />
    </div>
    <NuxtLink
      v-if="url && title"
      :to="url"
      :class="b('title', { url: true }, true)"
      @click="$emit('click-on-link')"
    >
      {{ title }}
    </NuxtLink>
    <div v-else-if="title" :class="b('title', true)">{{ title }}</div>
    <slot name="list" />
    <div v-if="!withoutFooter" :class="b('footer', true)">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { ProductCardBodyProps } from '../../model';
import { ProductChip } from '@/features/product/chip';

defineEmits(['click-on-link']);
const { b } = useStyle('product-card-body');

defineProps<ProductCardBodyProps>();
</script>

<style scoped lang="scss">
@import '../desktop';

$block: 'product-card-body';

.#{$block} {
  display: flex;
  flex-direction: column;

  &--desktop {
    @include small-desktop {
      @include desktop-body($block);
    }
  }

  &__title--url {
    text-decoration: none;
    transition: color 0.3s ease;
  }

  &--theme--366 {
    gap: 8px;
    grid-column: span 2 / span 2;
  }

  &--theme--gz {
    @include fontCapture;
  }

  &__title--theme--366 {
    @include fontCapture;
    color: color(mine-shaft);

    &.#{$block}__title--url:hover {
      color: color(secondary);
    }
  }

  &__title--theme--gz {
    color: color(black-dark);
    font-size: 1rem;
    font-weight: 500;

    @include tablet {
      font-size: 0.875rem;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      text-overflow: ellipsis;
      overflow: hidden;
    }

    &.#{$block}__title--url:hover {
      color: color(primary);
    }
  }

  &__chip-line {
    display: flex;
    flex-flow: row wrap;

    &--theme--366 {
      gap: 8px;
    }

    &--theme--gz {
      position: absolute;
      top: 10px;
      left: 16px;
      right: 55px;
      flex-flow: row wrap;
      gap: 4px;
    }
  }

  &__footer {
    display: flex;

    &:empty {
      display: none;
    }

    &--theme--366 {
      @include fontCapture;
      margin-top: 8px;
      flex-direction: column;
      gap: 4px;
    }

    &--theme--gz {
      flex-direction: column;
      gap: 2px;
      margin: 12px 0 0;
      padding: 8px 0;
      border-top: 1px solid color(grey-whisper);
      border-bottom: 1px solid color(grey-whisper);
    }
  }
}
</style>
