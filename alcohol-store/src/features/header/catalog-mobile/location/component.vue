<template>
  <div :class="b()">
    <p :class="b('left')"><component :is="SvgIcons.location" />Москва</p>
    <component :is="SvgIcons.arrowRight" :class="b('arrow')" />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style';
import { SvgIcons } from '~/shared/ui/svg/model';

const { b } = useStyle('header-catalog-location');
</script>

<style scoped lang="scss">
$block: 'header-catalog-location';

.#{$block} {
  display: flex;
  justify-content: space-between;
  border-radius: 12px;
  padding: 10px 12px;
  background-color: color(ghost-lavender);

  @include small-desktop {
    display: none;
  }

  &__left {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  &__arrow {
    width: 20px;
    height: 20px;
  }
}
</style>
