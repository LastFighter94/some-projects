<template>
  <div :class="[b(), `drink-type-card-item--${variant}`]">
    <p :class="b('title')">{{ title }}</p>
    <img :class="b('image')" :src="imageUrl" alt="" />
  </div>
</template>

<script setup lang="ts">
import type { drinkTypeVariant } from '~/pages/article/components/drink-type-card-item/model';
import { useStyle } from '~/shared/lib/style';

withDefaults(
  defineProps<{
    title: string;
    imageUrl: string;
    variant?: drinkTypeVariant;
  }>(),
  { variant: 'default' },
);

const { b } = useStyle('drink-type-card-item');
</script>

<style scoped lang="scss">
$block: 'drink-type-card-item';

.#{$block} {
  position: relative;
  padding: 12px;
  background-color: color(light-grey);
  border-radius: 16px;
  width: 163px;
  height: 89px;
  overflow: hidden;
  cursor: pointer;
  transition: filter 0.2s;

  @include hover {
    filter: brightness(90%);
  }

  &__title {
    color: color(dark-violet);
    font-size: 16px;
    font-weight: 600;
    line-height: 140%;
    max-width: 110px;
  }

  &__image {
    position: absolute;
    top: 22px;
    right: 0;
    width: 70px;
    height: 70px;
  }
}

.#{$block}--primary {
  max-width: 168px;
  height: 120px;

  @include small-desktop {
    width: 100%;
    max-width: 396px;
  }

  .#{$block}__image {
    position: absolute;
    width: 70px;
    height: 70px;
    top: 50px;
    right: 20px;

    @include small-desktop {
      right: 40px;
    }
  }
}
</style>
