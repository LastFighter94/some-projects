<template>
  <span :class="b()">
    <img
      v-if="image"
      v-bind="image"
      :class="b('img')"
      :alt="alt"
      loading="lazy"
      :itemprop="itemProp ? itemProp : ''"
    />
    <img
      v-else-if="isDefaultTheme"
      src="public/placeholder/366/no-photo.png"
      :class="b('img')"
      :alt="alt"
      loading="lazy"
    />
    <img
      v-else
      src="public/placeholder/gz/no-photo.png"
      :class="b('img')"
      :alt="alt"
      loading="lazy"
    />
  </span>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { ProductImageSizes } from '@/features/product/card/shared/image/model.ts';
import { useStyle } from '@/shared/lib/style.ts';
import { FileDto } from '@/entities/product';
import { MediaImageParams } from '@/features/media/image/model.ts';
import getImageLink from './composables/get-image-link.ts';
import { ImageFormatFromServer } from '@/app/api';

const { b } = useStyle('media-image');
const {
  public: { isDefaultTheme, apiMediaUrl },
} = useRuntimeConfig();

const props = defineProps({
  file: {
    type: Object as PropType<FileDto | null>,
    default: () => null,
  },
  size: {
    type: String as PropType<ProductImageSizes | ImageFormatFromServer>,
    validator: (val: ImageFormatFromServer) =>
      Object.values(ImageFormatFromServer).includes(val),
    default: ImageFormatFromServer.ORIGINAL,
  },
  itemProp: {
    type: String,
    default: '',
  },
});

const image = computed<MediaImageParams | null>(() => {
  const { size, file } = props;
  const { links = {} } = file || {};
  const retina = `${size}_RETINA` as ImageFormatFromServer;

  if (!links || !Object.keys(links).length) {
    return null;
  }

  const resultImage: MediaImageParams = {
    src: getImageLink(apiMediaUrl, file, size),
  };

  if (retina in links && links[retina]) {
    resultImage.srcset = `${apiMediaUrl}/${links[retina]} 2x`;
  }

  return resultImage.src ? resultImage : null;
});
const alt = computed<string>(() => props.file?.name || 'image');
</script>

<style scoped lang="scss">
$block: media-image;

.#{$block} {
  display: flex;
  align-items: center;

  &__img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}
</style>
