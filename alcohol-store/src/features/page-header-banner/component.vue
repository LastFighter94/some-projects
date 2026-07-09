<template>
  <div :class="b()">
    <div :class="b('content')">
      <slot name="content">
        <div v-if="title" :class="b('title')">{{ title }}</div>
        <div v-if="text" :class="b('text')">{{ text }}</div>
      </slot>
      <slot name="action" />
    </div>
    <picture :class="b('picture')">
      <slot />
    </picture>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';

defineProps<{
  title?: string;
  text?: string;
}>();

const { b } = useStyle('page-header-banner');
</script>

<style scoped lang="scss">
$block: page-header-banner;

.#{$block} {
  position: relative;
  line-height: 0;
  border-radius: 16px;
  overflow: hidden;

  &__content {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    padding: 32px 20px;

    @include tablet {
      padding: 40px;
    }
  }

  &__title {
    color: color(white);

    @include font(h1);
  }

  &__text {
    max-width: 502px;
    margin-top: 12px;
    color: color(white);

    @include font(h5Med);
  }

  &__picture {
    user-select: none;
  }
}
</style>
