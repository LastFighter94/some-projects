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
      v-else
      src="assets/images/no-photo.png"
      :class="b('img')"
      :alt="alt"
      loading="lazy"
    />
    <span v-if="hasBadge" :class="b('badge')">{{ badgeText }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed, type PropType } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { ProductImageSizes } from '@/features/product/card/shared/image/model.ts';
import { useStyle } from '@/shared/lib/style.ts';
import { type FileDto } from '~/entities/product/model';
import { type MediaImageParams } from '@/features/media/image/model.ts';
import getImageLink from './composables/get-image-link.ts';
import { ImageFormatFromServer } from '@/app/api';

const { b } = useStyle('media-image');
const {
  public: { apiMediaUrl },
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
  hasBadge: {
    type: Boolean,
    default: false,
  },
  badgeText: {
    type: String,
    default: 'Советы',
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
  position: relative;
  display: flex;
  align-items: center;

  &__img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  &__badge {
    position: absolute;
    top: 19px;
    left: 16px;
    padding: 4px 10px;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.8);
    color: color(amethyst-purple);
    font-size: 12px;
    font-weight: 600;
    line-height: 130%;

    @include small-desktop {
      padding: 5px 10px;
      font-size: 14px;
    }
  }
}
</style>
