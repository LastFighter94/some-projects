<template>
  <div :class="b('container', { size })">
    <img
      v-if="image"
      v-bind="dynamicImageProps"
      :src="image.src"
      :srcset="image.srcset"
      :class="b('img', true)"
      alt="poster"
    />
    <img
      v-else-if="isDefaultTheme"
      src="public/placeholder/366/no-photo.png"
      :class="b('img', true)"
      alt="poster"
      loading="lazy"
      itemprop="contentUrl"
    />
    <img
      v-else
      src="public/placeholder/gz/no-photo.png"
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
import {
  ProductImageDefaultProps,
  ProductImageProps,
  ProductImageSizes,
} from '@/features/product/card/shared/image/model.ts';
import { ImageFormatFromServer } from '@/app/api';
import { useStyle } from '@/shared/lib/style.ts';

/**
 * size=XS - 80x80 размер контейнера изображения
 * size=S - 150x150 размер контейнера изображения
 * size=M - 200x200 размер контейнера изображения
 * size=L - 350x350 размер контейнера изображения
 */
const props = withDefaults(
  defineProps<ProductImageProps>(),
  ProductImageDefaultProps,
);

const { b } = useStyle('product-card-image');
const {
  public: { isDefaultTheme, apiMediaUrl },
} = useRuntimeConfig();

const dynamicImageProps = computed(() => {
  const data: Record<string, any> = {};

  if (props.itempropImage) {
    data.itemprop = props.itempropImage;
  }

  if (props.lazyLoading) {
    data.loading = 'lazy';
  }

  return data;
});

const image = computed(() => {
  const { links = {} } = props.poster || {};

  if (!links || !Object.keys(links).length) {
    return null;
  }

  const resultImage = {
    src: '',
    srcset: '',
  };

  switch (props.size) {
    case ProductImageSizes.XS:
      resultImage.src = `${apiMediaUrl}/${links[ImageFormatFromServer.XS_RETINA]}`;
      resultImage.srcset = `${apiMediaUrl}/${links[ImageFormatFromServer.XS_RETINA]} 2x`;
      break;
    case ProductImageSizes.M:
      resultImage.src = `${apiMediaUrl}/${links[ImageFormatFromServer.M_RETINA]}`;
      resultImage.srcset = `${apiMediaUrl}/${links[ImageFormatFromServer.M_RETINA]} 2x`;
      break;
    case ProductImageSizes.L:
      resultImage.src = `${apiMediaUrl}/${links[ImageFormatFromServer.L_RETINA]}`;
      resultImage.srcset = `${apiMediaUrl}/${links[ImageFormatFromServer.L_RETINA]} 2x`;
      break;
    case ProductImageSizes.S:
    default:
      resultImage.src = `${apiMediaUrl}/${links[ImageFormatFromServer.S_RETINA]}`;
      resultImage.srcset = `${apiMediaUrl}/${links[ImageFormatFromServer.S_RETINA]} 2x`;
      break;
  }

  return resultImage.src && !resultImage.src.includes('undefined')
    ? resultImage
    : null;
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

      .#{$block} {
        &__img {
          max-height: 80px;
        }
      }
    }

    &--size--S {
      width: 150px;
      height: 150px;

      .#{$block} {
        &__img {
          max-height: 150px;
        }
      }
    }

    &--size--M {
      width: 200px;
      height: 200px;

      .#{$block} {
        &__img {
          max-height: 200px;
        }
      }
    }

    &--size--L {
      width: 350px;
      height: 350px;

      .#{$block} {
        &__img {
          max-height: 350px;
        }
      }
    }
  }

  &__img {
    //display: block;
    //max-width: 100%;
    //max-height: 100%;
    //margin: 0 auto;

    width: 100%;
    height: 100%;
    object-fit: contain;
  }
}
</style>
