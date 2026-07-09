<template>
  <component :is="tag" v-bind="dynamicProps" :class="b()">
    <BannerPicture
      :picture="currentBanner"
      :show-desktop="verticalBanner"
      media-for-tablet="smallTablet"
    >
      <template #default="{ img }">
        <img
          :key="String(img)"
          :src="img"
          alt=""
          :class="b('img', { vertical: !!verticalBanner })"
        />
      </template>
    </BannerPicture>
  </component>
</template>

<script setup lang="ts">
import { useStyle } from '~/shared/lib/style.ts';
import { BannerPicture } from '~/features/banner/picture';
import { useCatalogWidgetStore } from '~/features/catalog-widget/store';
import type { BannerFromServer } from '~/entities/banner';

const { b } = useStyle('catalog-banner');

const catalogWidgetStore = useCatalogWidgetStore();

const props = defineProps<{ position: number; verticalBanner?: boolean }>();

const NuxtLink = resolveComponent('NuxtLink');

const currentBanner = computed<BannerFromServer | undefined>(
  () => catalogWidgetStore.bannerState.activeBanners[props.position],
);

const tag = computed(() => {
  if (currentBanner.value?.url) {
    return typeof NuxtLink === 'string' ? 'a' : NuxtLink;
  }

  return 'div';
});
const dynamicProps = computed(() => {
  const url = currentBanner.value?.url;

  if (url) {
    if (typeof NuxtLink === 'string') {
      return { href: url };
    }

    return { to: url };
  }

  return null;
});
</script>

<style scoped lang="scss">
$block: catalog-banner;

.#{$block} {
  position: relative;
  grid-column: 1 / span 2;
  border-radius: 16px;

  @include desktop {
    grid-column: auto;
  }

  &__img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  &__img--vertical {
    @include desktop {
      position: absolute;
      top: 0;
      left: 0;
    }
  }
}
</style>
