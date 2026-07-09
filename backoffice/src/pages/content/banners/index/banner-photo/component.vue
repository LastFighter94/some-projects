<template>
  <div :class="b()">
    <img v-if="image" :src="image" :class="b('image')" alt="" />

    <uiIcon v-else name="no-image" :size="45" />
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';
import { ProductPhotoSizes } from '@/api/model/product.ts';
import { useMultimedia } from '@/composables/multimedia';
import { Banner } from '@/api/generated/cms';

const { b } = useStyle('banner-photo');

const multimedia = useMultimedia();

const props = defineProps({
  row: {
    type: Object as PropType<Banner>,
    default: () => ({}),
  },
});

const image = computed(() => {
  const deskImage = props.row.desktopBannerUrl;

  if (!deskImage) {
    return null;
  }

  const links = deskImage.links || {};

  if (!Object.keys(links).length) {
    return null;
  }

  const image = links[ProductPhotoSizes.l] || links[ProductPhotoSizes.original] || null;

  return image ? multimedia.getSrc(image) : null;
});
</script>

<style scoped lang="scss">
.banner-photo {
  width: 250px;
  height: 48px;
  border-radius: 8px;
  overflow: hidden;
  align-items: center;
  display: flex;

  &__image {
    display: block;
    height: 100%;
    object-fit: contain;
    width: 100%;
  }
}
</style>
