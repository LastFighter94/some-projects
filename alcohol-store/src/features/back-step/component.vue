<template>
  <div :class="b('', { noMargin: noMargin ?? false })">
    <component :is="SvgIcons.arrowLeft" :class="b('icon-back')" />
    <p :class="b('text')">{{ name }}</p>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { SvgIcons } from '~/shared/ui/svg/model.ts';

const { b } = useStyle('back-to-shop');

defineProps<{
  name: string;
  noMargin?: boolean;
}>();
</script>

<style scoped lang="scss">
$block: 'back-to-shop';

.#{$block} {
  display: flex;
  align-items: center;
  cursor: pointer;
  gap: 4px;
  margin-bottom: 20px;

  @include small-desktop {
    margin-bottom: 32px;
  }

  &--noMargin {
    margin-bottom: 0;
  }

  &__icon-back {
    color: color(amethyst-purple);
  }

  &__text {
    color: color(amethyst-purple);
    font-weight: 600;
    font-size: 14px;
    line-height: 140%;

    @include small-desktop {
      font-size: 16px;
    }
  }
}
</style>
