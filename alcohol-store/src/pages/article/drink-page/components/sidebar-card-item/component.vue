<template>
  <div :class="b()">
    <img :class="b('image')" :src="imageUrl" alt="" />

    <div :class="b('info')">
      <p :class="b('title')">{{ title }}</p>
      <p :class="b('text')">{{ text }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';

defineProps<{
  imageUrl: string;
  title: string;
  text: string;
}>();

const { b } = useStyle('sidebar-card-item');
</script>

<style scoped lang="scss">
$block: 'sidebar-card-item';

.#{$block} {
  padding: 13px 14px;
  border-radius: 16px;
  background-color: color(white);
  display: flex;
  align-items: center;
  gap: 20px;

  &__image {
    width: 44px;
    height: 44px;

    @include small-desktop {
      width: 54px;
      height: 54px;
    }
  }

  &__info {
    display: flex;
    flex-direction: column;
    gap: 4px;

    @include small-desktop {
      gap: 10px;
    }
  }

  &__title {
    color: color(dark-violet);
    font-size: 14px;
    font-weight: 600;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
    }
  }

  &__text {
    color: color(dark-grey);
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;

    @include small-desktop {
      line-height: 130%;
    }
  }
}
</style>
