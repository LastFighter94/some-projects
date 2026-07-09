<template>
  <div :class="b(true)">
    <picture>
      <source
        :srcset="HandRightDesktop"
        :media="`(min-width: ${Media.desktop}px)`"
        :class="b('image')"
      />
      <img :class="b('image')" :src="HandRightMobile" alt="" />
    </picture>
    <MarqueeBanner text="А ВЫ ЗНАЕТЕ, ЧТО..." />
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/shared/lib/style';
import { Media } from '@/shared/lib/media.ts';
import { MarqueeBanner } from '@/pages/posovetudermatologa/components/marquee-banner';

import HandRightDesktop from '@/public/placeholder/gz/marquee-banner/hand-right-desktop.png';
import HandRightMobile from '@/public/placeholder/gz/marquee-banner/hand-right.png';

const { b } = useStyle('do-you-know');
</script>

<style scoped lang="scss">
$block: 'do-you-know';

.#{$block} {
  padding-top: 131px;
  position: relative;

  &__image {
    position: absolute;
    right: 0;
    top: 15px;
    z-index: 1;

    @include tablet {
      top: -15px;
    }
  }
}
</style>
