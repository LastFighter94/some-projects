<template>
  <picture>
    <source
      v-if="showDesktop"
      :srcset="imgLinkDesktop"
      :media="`(min-width: ${Media.desktop}px)`"
      type="image/png"
    />
    <source
      v-if="showTablet"
      :srcset="imgLinkTablet"
      type="image/png"
      :media="`(min-width: ${Media[mediaForTablet || 'smallDesktop']}px)`"
    />
    <slot :img="imgLinkMobile" />
  </picture>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { type PropType } from 'vue';
import { Media } from '@/shared/lib/media.ts';
import { type BannerSection } from '~/entities/banner/model';
import { commonAdapter } from '~/app/api/common';
import { ImageFormatFromServer } from '~/app/api';

const props = defineProps({
  picture: {
    type: Object as PropType<BannerSection | null>,
    default: () => null,
  },
  showDesktop: {
    type: Boolean,
    default: true,
  },
  showTablet: {
    type: Boolean,
    default: true,
  },
  mediaForTablet: {
    type: String as PropType<keyof typeof Media | null>,
    default: () => null,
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
