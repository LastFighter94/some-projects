<template>
  <div :class="b(true)">
    <picture>
      <source
        :srcset="TakePartDesktop"
        :media="`(min-width: ${Media.desktop}px)`"
        :class="b('image')"
      />
      <img :class="b('image')" :src="TakePartMobile" alt="" />
    </picture>
    <MarqueeBanner text="ПРИМИТЕ УЧАСТИЕ В РОЗЫГРЫШЕ" />
  </div>
</template>

<script setup lang="ts">
import { MarqueeBanner } from '@/pages/posovetudermatologa/components/marquee-banner';
import { Media } from '@/shared/lib/media.ts';
import TakePartDesktop from '@/public/placeholder/gz/marquee-banner/take-part-desktop.png';
import TakePartMobile from '@/public/placeholder/gz/effective-security/hand-promo.png';
import { useStyle } from '@/shared/lib/style';

const { b } = useStyle('take-part');
</script>

<style scoped lang="scss">
$block: 'take-part';

.#{$block} {
  padding-top: 80px;
  padding-bottom: 14px;
  position: relative;

  @include tablet {
    padding-bottom: 74px;
  }

  &__image {
    position: absolute;
    top: -10px;
    z-index: 1;

    @include tablet {
      top: -65px;
    }
  }
}
</style>
