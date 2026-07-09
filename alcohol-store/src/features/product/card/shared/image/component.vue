<template>
  <div :class="b('container', { size })">
    <img
      v-if="image"
      :src="image.src"
      :srcset="image.srcset"
      :class="b('img', true)"
      alt="poster"
      loading="lazy"
      itemprop="image"
    />
    <img
      v-else
      :src="NoPhotoImage"
      :class="b('img', true)"
      alt="poster"
      loading="lazy"
      itemprop="contentUrl"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import NoPhotoImage from '~/assets/images/no-photo.png';
import {
  ProductImageDefaultProps,
  type ProductImageProps,
  ProductImageSizes,
} from '~/features/product/card/shared/image/model';
import { ImageFormatFromServer } from '~/app/api/model';
import { useStyle } from '@/shared/lib/style.ts';

/**
 * size=XS - 80x80
 * size=S - 150x150
 * size=M - 200x200
 * size=L - 350x350
 */
const props = withDefaults(
  defineProps<ProductImageProps>(),
  ProductImageDefaultProps,
);

const { b } = useStyle('product-card-image');

const {
  public: { apiMediaUrl },
} = useRuntimeConfig();

const image = computed(() => {
  const { links = {} } = props.poster || {};

  if (!links || !Object.keys(links).length) {
    return null;
  }

  const result = {
    src: '',
    srcset: '',
  };

  switch (props.size) {
    case ProductImageSizes.XS:
      result.src = `${apiMediaUrl}/${links[ImageFormatFromServer.XS_RETINA]}`;
      result.srcset = `${apiMediaUrl}/${links[ImageFormatFromServer.XS_RETINA]} 2x`;
      break;
    case ProductImageSizes.M:
      result.src = `${apiMediaUrl}/${links[ImageFormatFromServer.M_RETINA]}`;
      result.srcset = `${apiMediaUrl}/${links[ImageFormatFromServer.M_RETINA]} 2x`;
      break;
    case ProductImageSizes.L:
      result.src = `${apiMediaUrl}/${links[ImageFormatFromServer.L_RETINA]}`;
      result.srcset = `${apiMediaUrl}/${links[ImageFormatFromServer.L_RETINA]} 2x`;
      break;
    case ProductImageSizes.S:
    default:
      result.src = `${apiMediaUrl}/${links[ImageFormatFromServer.S_RETINA]}`;
      result.srcset = `${apiMediaUrl}/${links[ImageFormatFromServer.S_RETINA]} 2x`;
      break;
  }

  return result.src && !result.src.includes('undefined') ? result : null;
});
</script>

<style scoped lang="scss">
$block: product-card-image;

.product-card-image {
  &__container {
    display: flex;
    align-items: center;
    height: 100%;

    &--size--XS {
      width: 80px;
      height: 80px;

      .#{$block}__img {
        max-height: 80px;
      }
    }

    &--size--S {
      width: 150px;
      height: 150px;

      .#{$block}__img {
        max-height: 150px;
      }
    }

    &--size--M {
      width: 200px;
      height: 200px;

      .#{$block}__img {
        max-height: 200px;
      }
    }

    &--size--L {
      width: 350px;
      height: 350px;

      .#{$block}__img {
        max-height: 350px;
      }
    }
  }

  &__img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}
</style>
