<template>
  <div :class="b()">
    <picture>
      <source
        :srcset="AboutUsBannerDesktop"
        :media="`(min-width: ${Media.desktop}px)`"
        :class="b('image')"
      />
      <img :class="b('image')" :src="AboutUsBannerMobile" alt="" />
    </picture>
  </div>
</template>

<script setup lang="ts">
import { Media } from '~/shared/lib/media';
import AboutUsBannerDesktop from '~/assets/images/about-us/about-us-banner-desktop.png';
import AboutUsBannerMobile from '~/assets/images/about-us/about-us-banner-mobile.png';
import { useStyle } from '~/shared/lib/style';

const { b } = useStyle('about-us-banner-section');
</script>

<style scoped lang="scss">
$block: 'about-us-banner-section';
.#{$block} {
  &__image {
    width: 100%;
  }
}
</style>
