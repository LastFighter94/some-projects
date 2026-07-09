<template>
  <div :class="b()">
    <div :class="b('current-image')">
      <img :class="b('image')" :src="currentImage" alt="" />
    </div>
    <div :class="b('gallery')">
      <img
        v-for="item in gallery"
        :key="item.id"
        :class="
          b('gallery-image', { 'is-active': item.imageUrl === currentImage })
        "
        :src="item.imageUrl"
        alt=""
        @click="selectImage(item.imageUrl)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useStyle } from '~/shared/lib/style';

export interface IFeedbackGalleryImages {
  id: number | undefined;
  imageUrl: string;
}

const props = defineProps<{
  gallery: IFeedbackGalleryImages[];
  startImage?: IFeedbackGalleryImages;
}>();

const currentImage = ref(
  props.startImage?.imageUrl ?? props.gallery[0]?.imageUrl,
);

watch(
  () => props.startImage,
  (val) => {
    if (val) currentImage.value = val.imageUrl;
  },
);

function selectImage(imageUrl: string) {
  currentImage.value = imageUrl;
}

const { b } = useStyle('feedback-gallery-modal');
</script>

<style scoped lang="scss">
$block: 'feedback-gallery-modal';

.#{$block} {
  display: flex;
  flex-direction: column;
  gap: 32px;

  @include small-desktop {
    width: 100%;
  }

  &__current-image {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__image {
    max-width: 343px;
    height: 480px;
  }

  &__gallery {
    max-width: 343px;
    overflow-y: scroll;
    display: flex;
    align-items: center;
    padding: 0 16px;
    gap: 8px;

    @include small-desktop {
      max-width: unset;
    }

    &-image {
      width: 60px;
      height: 60px;
      border-radius: 8px;
      cursor: pointer;

      &--is-active {
        border: 1px solid color(amethyst-purple);
      }
    }
  }
}
</style>
