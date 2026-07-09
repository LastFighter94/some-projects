<template>
  <div :class="b()">
    <div v-if="isVideo && image" :class="b('preview-video-wrapper')">
      <!-- eslint-disable-next-line vuejs-accessibility/media-has-caption -->
      <video
        :class="b('preview-video')"
        :src="image"
        autoplay
        playsinline
        muted
        loop
      >
        <source :src="image" type="video/mp4">
      </video>
    </div>

    <img v-else-if="image" :src="image" :class="b('image')" alt="" />

    <uiIcon v-else name="no-image" :size="45" />
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useStyle } from '@/utils/style.ts';
import { uiIcon } from '@/components/ui/icon';
import { ProductDto, ProductSearchDto } from '@/api/generated/product';
import { ProductPhotoSizes } from '@/api/model/product.ts';
import { useMultimedia } from '@/composables/multimedia';
import { MultimediaFile, MultimediaFileContentTypeEnum } from '@/api/generated/multimedia';

const { b } = useStyle('product-photo');

const multimedia = useMultimedia();

const props = defineProps({
  row: {
    type: Object as PropType<ProductSearchDto | MultimediaFile | ProductDto>,
    default: () => ({}),
  },
});

const isVideo = computed(() => {
  return (props.row as MultimediaFile).contentType === MultimediaFileContentTypeEnum.Video;
});

const image = computed(() => {
  if ((props.row as MultimediaFile).path) {
    return multimedia.getSrc(props.row.id as string);
  }

  if (!(props.row as ProductSearchDto)?.mainImage && !(props.row as ProductDto)?.media) {
    return null;
  }

  const links = (props.row as ProductSearchDto)?.mainImage?.links || (props.row as ProductDto)?.media?.mainImage?.links || {};

  if (!Object.keys(links).length) {
    return null;
  }

  const image = links[ProductPhotoSizes.xsRetina] || null;

  return image ? multimedia.getSrc(image) : null;
});
</script>

<style scoped lang="scss">
.product-photo {
  width: 48px;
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

  &__preview-video {
    display: block;
    width: 48px;
    height: 48px;
    border-radius: 10px;
  }

  &__preview-video-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;

    &::after {
      content: '';
      position: absolute;
      z-index: 1;
      width: 18px;
      height: 12px;
    }

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 64px;
      height: 64px;
      border-radius: 10px;
      background-color: color('black', 0.15);
    }
  }
}
</style>
