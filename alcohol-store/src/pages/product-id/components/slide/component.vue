<template>
  <div :class="b()">
    <div :class="b('left')">
      <div :class="b('slide')">
        <div :class="b('gallery')">
          <button
            v-show="canScrollUp"
            type="button"
            :class="b('gallery-arrow', { up: true })"
            :disabled="!canScrollUp"
            @click="scrollUp"
          >
            <SvgIcon name="arrowLeft" :class="b('arrow-icon')" />
          </button>

          <div
            ref="thumbsViewport"
            :class="b('gallery-viewport')"
            @wheel.passive="onWheel"
          >
            <ProductImage
              v-for="(url, idx) in galleryItems"
              :key="idx"
              :ref="(el) => setThumbRef(el, idx)"
              :poster="productStore.getProductData?.media?.mainImage"
              :size="ProductImageSizes.S"
              :class="b('gallery-image', { active: url === activeImg })"
              @click="onClickImage(url, idx)"
              @load="updateArrows"
            />
          </div>

          <button
            v-show="canScrollDown"
            type="button"
            :class="b('gallery-arrow', { down: true })"
            :disabled="!canScrollDown"
            @click="scrollDown"
          >
            <SvgIcon name="arrowLeft" :class="b('arrow-icon')" />
          </button>
        </div>

        <div :class="b('image')">
          <img
            v-if="activeImg"
            :src="fullImageUrl(activeImg)"
            alt="product"
            @click="isModalOpened = true"
          />
        </div>
      </div>

      <p :class="b('text')">
        Внешний вид товара может отличаться от изображения
      </p>
    </div>

    <ModalDialog
      v-model:show="isModalOpened"
      :view="ModalDialogViews.TERTIARY"
      mobile-display-center
    >
      <template #content>
        <client-only>
          <div :class="b('viewer')">
            <swiper
              :modules="swiperModules"
              :slides-per-view="1"
              :space-between="0"
              :pagination="{ clickable: true }"
              :navigation="navigationOptions"
              :autoplay="{ delay: 4000, disableOnInteraction: false }"
              :initial-slide="activeIndex"
              :class="b('swiper')"
              @swiper="onSwiper"
            >
              <swiper-slide v-for="(url, idx) in galleryItems" :key="idx">
                <div :class="b('slide-wrap')">
                  <ProductImage
                    :class="b('slide-image')"
                    :poster="productStore.getProductData?.media?.mainImage"
                    :size="ProductImageSizes.M"
                  />
                </div>
              </swiper-slide>
            </swiper>

            <ButtonCircle
              class="custom-swiper-absolute-prev"
              :icon="'bigArrowRight'"
              :rotate-degree="RotateDegrees.Deg180"
            />
            <ButtonCircle
              class="custom-swiper-absolute-next"
              :icon="'bigArrowRight'"
            />
          </div>
        </client-only>
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import {
  ref,
  computed,
  watch,
  nextTick,
  onMounted,
  onUnmounted,
  type ComponentPublicInstance,
} from 'vue';
import { useRuntimeConfig } from 'nuxt/app';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper/types';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { ButtonCircle } from '~/shared/ui/ui-button/button-circle';
import { RotateDegrees } from '~/shared/ui/ui-button/button-circle/model.ts';
import { SvgIcon } from '~/shared/ui/svg';
import { useStyle } from '~/shared/lib/style';
import {
  ProductImage,
  ProductImageSizes,
} from '~/features/product/card/shared/image';
import { useProductStore } from '~/entities/product/store.ts';

const swiperModules = [Navigation, Pagination, Autoplay];
const navigationOptions = {
  prevEl: '.custom-swiper-absolute-prev',
  nextEl: '.custom-swiper-absolute-next',
} as const;

const productStore = useProductStore();
const {
  public: { apiMediaUrl },
} = useRuntimeConfig();

const galleryItems = computed<string[]>(() => {
  const links = productStore.getProductData?.media?.mainImage?.links;
  if (!links || Object.keys(links).length === 0) return [];
  return Object.values(links);
});

const activeImg = ref<string>('');
const isModalOpened = ref(false);

watch(
  galleryItems,
  (val) => {
    if (val.length && !activeImg.value) {
      activeImg.value = val[0];
    }
  },
  { immediate: true },
);

function fullImageUrl(url: string): string {
  return `${apiMediaUrl}/${url}`;
}

const thumbsViewport = ref<HTMLElement | null>(null);
const thumbRefs = ref<HTMLElement[]>([]);
function setThumbRef(
  el: Element | ComponentPublicInstance | null,
  idx: number,
) {
  const node = el as HTMLElement | null;
  if (node) thumbRefs.value[idx] = node;
}
const canScrollUp = ref(false);
const canScrollDown = ref(false);
const THUMB_STEP = 90;

function updateArrows() {
  const el = thumbsViewport.value;
  if (!el) return;
  canScrollUp.value = el.scrollTop > 0;
  canScrollDown.value = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
}
function scrollUp() {
  thumbsViewport.value?.scrollBy({ top: -THUMB_STEP, behavior: 'smooth' });
}
function scrollDown() {
  thumbsViewport.value?.scrollBy({ top: THUMB_STEP, behavior: 'smooth' });
}
function onWheel(e: WheelEvent) {
  thumbsViewport.value?.scrollBy({ top: e.deltaY });
}

// Client-only эффекты
onMounted(() => {
  thumbsViewport.value?.addEventListener('scroll', updateArrows, {
    passive: true,
  });
  window.addEventListener('resize', updateArrows);

  nextTick(() => {
    updateArrows();
    requestAnimationFrame(updateArrows);
  });
});

onUnmounted(() => {
  thumbsViewport.value?.removeEventListener('scroll', updateArrows as any);
  window.removeEventListener('resize', updateArrows);
});

function onClickImage(url: string, idx: number) {
  activeImg.value = url;
  nextTick(() => {
    thumbRefs.value[idx]?.scrollIntoView({ block: 'nearest' });
    updateArrows();
  });
}

const swiperInst = ref<SwiperInstance | null>(null);
function onSwiper(s: SwiperInstance) {
  swiperInst.value = s;
}
const activeIndex = computed(() =>
  galleryItems.value.findIndex((url) => url === activeImg.value),
);

watch(isModalOpened, async (open) => {
  if (open) {
    await nextTick();
    swiperInst.value?.slideTo(activeIndex.value, 0);
    swiperInst.value?.update();
    swiperInst.value?.autoplay?.start();
  } else {
    swiperInst.value?.autoplay?.stop();
  }
  nextTick(updateArrows);
});

const { b } = useStyle('product-slider');
</script>

<style scoped lang="scss">
$block: 'product-slider';

.#{$block} {
  margin-top: 32px;
  display: none;

  @include tablet {
    display: flex;
  }

  &__left {
    display: flex;
    flex-direction: column;
  }

  &__slide {
    display: flex;
    gap: 20px;
  }

  &__gallery {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 60px;
    gap: 4px;
  }

  &__gallery-viewport {
    display: flex;
    flex-direction: column-reverse;
    max-height: 478px;
    overflow-y: hidden;
    padding: 2px 0;
    gap: 8px;
  }

  &__gallery-image {
    max-width: 60px;
    height: 82px;
    border-radius: 8px;
    border: 1px solid color(grey-line);
    object-fit: cover;
    cursor: pointer;

    &--active {
      border: 1px solid color(amethyst-purple);
    }
  }

  &__gallery-arrow {
    width: 100%;
    height: 20px;
    border-radius: 24px;
    border: none;
    background-color: color(ice-moon);
    align-items: center;
    justify-content: center;
    cursor: pointer;

    &:hover {
      border-color: color(amethyst-purple);
    }
    &:disabled {
      cursor: default;
    }

    &--down {
      transform: rotate(180deg);
    }
  }

  &__arrow-icon {
    transform: rotate(90deg);
  }

  &__image {
    min-width: 325px;
    height: 478px;
    border-radius: 16px;
    overflow: hidden;
    cursor: zoom-in;

    @include tablet {
      max-width: 325px;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }

  &__text {
    margin-top: 16px;
    color: color(dark-grey);
    font-size: 14px;
    line-height: 130%;
  }

  &__viewer {
    position: relative;
    width: 100%;
    height: 100%;
    padding: 24px 56px 32px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__swiper {
    width: 100%;
    max-width: 820px;
  }

  &__slide-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 60dvh;
  }

  &__slide-image {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    display: block;
  }
}

:deep(.swiper-pagination) {
  bottom: 8px;
}
:deep(.swiper-pagination-bullet) {
  background-color: color(lite-violet);
}
:deep(.swiper-pagination-bullet-active) {
  background-color: color(amethyst-purple);
}

.custom-swiper-absolute-prev {
  right: 10px;
}
</style>
