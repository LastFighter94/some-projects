<template>
  <UiContainer>
    <div :class="b(true)">
      <picture>
        <source
          :srcset="BannerDesktop"
          :media="`(min-width: ${Media.smallTablet}px)`"
          :class="b('image')"
        />
        <img :class="b('image')" :src="BannerMobile" alt="" />
      </picture>
    </div>
  </UiContainer>
</template>

<script setup lang="ts">
import { Media } from '@/shared/lib/media.ts';
import BannerMobile from '@/public/placeholder/gz/posovetudermatologa/banner-mobile.png';
import BannerDesktop from '@/public/placeholder/gz/posovetudermatologa/banner-desktop.png';
import { useStyle } from '@/shared/lib/style';
import { UiContainer } from '@/shared/ui/blocks/container';

const { b } = useStyle('banner-section');
</script>

<style scoped lang="scss">
$block: 'banner-section';

.#{$block} {
  width: 100%;
  margin-bottom: 24px;

  &__image {
    width: 100%;
    padding-bottom: 33px;

    @include tablet {
      padding-bottom: unset;
    }
  }
}
</style>
