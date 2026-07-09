<template>
  <div :class="b()">
    <SvgIcon name="share" :class="b('icon')" />
    <p :class="b('text')">Поделиться</p>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { SvgIcon } from '~/shared/ui/svg';

const { b } = useStyle('share-button');
</script>

<style scoped lang="scss">
$block: 'share-button';

.#{$block} {
  display: flex;
  align-items: center;
  align-self: end;
  gap: 4px;

  &__text {
    display: none;

    @include small-desktop {
      display: block;
      font-weight: 600;
      line-height: 140%;
      color: color(amethyst-purple);
      transition: color 0.2s;

      @include hover {
        color: color(bluebell);
      }
    }
  }
}
</style>
