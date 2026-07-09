<template>
  <ModalDialog :show="show" @close="onClose">
    <template #content>
      <div :class="b(true)">
        <div :class="b('content')">
          <swiper
            :class="b('slider')"
            :slides-per-view="1"
            :navigation="navigationProps"
            :modules="modules"
            @swiper="onSwiper"
          >
            <swiper-slide
              v-for="(slide, i) in images"
              :key="slide.name || i"
              :class="b('slide')"
            >
              <div :class="b('link')">
                <a
                  :href="getMediaImageLink(apiMediaUrl, slide)"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MediaImage :file="slide" :size="size" :class="b('img')" />
                </a>
              </div>
            </swiper-slide>
            <div ref="controlLast" :class="b('control-btn', { type: 'last' })">
              <ClientOnly>
                <UiIcon
                  :name="IconName.ARROW_RIGHT_SMALL"
                  width="24"
                  height="58"
                />
              </ClientOnly>
            </div>
            <div ref="controlNext" :class="b('control-btn', { type: 'next' })">
              <ClientOnly>
                <UiIcon
                  :name="IconName.ARROW_RIGHT_SMALL"
                  width="24"
                  height="58"
                />
              </ClientOnly>
            </div>
          </swiper>
        </div>
      </div>
    </template>
  </ModalDialog>
</template>

<script setup lang="ts">
import { onMounted, PropType, reactive, ref } from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import {
  NavigationOptions,
  Swiper as SwiperClass,
  SwiperModule,
} from 'swiper/types';
import 'swiper/scss';
import 'swiper/css/navigation';
import { useStyle } from '@/shared/lib/style.ts';
import { ModalDialog } from '@/shared/ui/modal/dialog';
import { FileDto } from '@/entities/product';
import { IconName, UiIcon } from '@/shared/ui/icon';
import { getMediaImageLink, MediaImage } from '@/features/media/image';
import { ProductImageSizes } from '@/features/product/card/shared/image';
import {
  MediaModalGalleryEvents,
  MediaModalGalleryEventNames,
} from './model.ts';

const { b } = useStyle('modal-gallery');

const {
  public: { apiMediaUrl },
} = useRuntimeConfig();

defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  images: {
    type: Array as PropType<FileDto[]>,
    default: () => [],
  },
  size: {
    type: String as PropType<ProductImageSizes>,
    validator: (val: ProductImageSizes) =>
      Object.values(ProductImageSizes).includes(val),
    default: ProductImageSizes.ORIGINAL,
  },
});
const emit = defineEmits<MediaModalGalleryEvents>();

const modules: SwiperModule[] = [Navigation];
const controlNext = ref(null);
const controlLast = ref(null);
const navigationProps = reactive<NavigationOptions>({
  nextEl: null,
  prevEl: null,
});
function onSwiper(swiper: SwiperClass) {
  emit(MediaModalGalleryEventNames.SWIPER_INIT, swiper);
}
function onClose() {
  emit(MediaModalGalleryEventNames.CLOSE);
}

onMounted(() => {
  navigationProps.prevEl = controlLast.value;
  navigationProps.nextEl = controlNext.value;
});
</script>

<style scoped lang="scss">
$block: modal-gallery;

.#{$block} {
  position: relative;
  max-width: 80vw;
  max-height: 85vh;
  margin: auto;
  display: flex;
  flex-direction: column;
  padding: 25px;
  cursor: default;

  &__close {
    display: flex;
    justify-content: flex-end;
    padding: 0 10px 0;
    margin-bottom: 10px;
    cursor: pointer;
  }

  &__slider {
    width: 100%;
  }

  &__content {
    display: flex;
    flex-grow: 1;
    overflow: hidden;
    user-select: none;
  }

  &__link {
    display: flex;
    justify-content: center;
    height: 100%;
  }

  &__img {
    height: 100%;
    transition: 0.3s ease;
    cursor: zoom-in;

    @include hover {
      transform: scale(1.02);
    }
  }

  &__control-btn {
    position: absolute;
    top: 0;
    height: 100%;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: color(grey-nobel);
    cursor: pointer;
    transition: 0.3s ease;
    z-index: 1;

    &:hover:not(.swiper-button-disabled) {
      color: color(primary);
    }

    &--type--last {
      left: 0;
      transform: rotate(180deg);
    }
    &--type--next {
      right: 0;
    }

    &.swiper-button-disabled {
      color: color(grey-whisper);
      cursor: not-allowed;
    }
  }
}
</style>
