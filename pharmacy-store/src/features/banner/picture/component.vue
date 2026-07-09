<template>
  <picture>
    <source
      :srcset="imgLinkDesktop"
      :media="`(min-width: ${Media.desktop}px)`"
      type="image/png"
    />
    <source
      v-if="showTablet"
      :srcset="imgLinkTablet"
      type="image/png"
      :media="`(min-width: ${Media.smallDesktop}px)`"
    />
    <slot :img="imgLinkMobile" :img-tablet="imgLinkTablet" />
  </picture>
</template>

<script setup lang="ts">
import { PropType } from 'vue';
import { Media } from '@/shared/lib/media.ts';
import { BannerSection } from '@/entities/banner';
import { commonAdapter, ImageFormatFromServer } from '@/app/api';

const props = defineProps({
  picture: {
    type: Object as PropType<BannerSection | null>,
    default: () => null,
  },
  showTablet: {
    type: Boolean,
    default: true,
  },
});

const defaultImg = computed(
  () =>
    props.picture?.desktopBannerUrl ||
    props.picture?.tabletBannerUrl ||
    props.picture?.mobileBannerUrl,
);
const imgLinkDesktop = computed(() =>
  commonAdapter.image(
    ImageFormatFromServer.L,
    props.picture?.desktopBannerUrl || defaultImg.value,
  ),
);
const imgLinkTablet = computed(() =>
  commonAdapter.image(
    ImageFormatFromServer.L,
    props.picture?.tabletBannerUrl || defaultImg.value,
  ),
);
const imgLinkMobile = computed(() =>
  commonAdapter.image(
    ImageFormatFromServer.L,
    props.picture?.mobileBannerUrl || defaultImg.value,
  ),
);
</script>

<style scoped lang="scss"></style>
