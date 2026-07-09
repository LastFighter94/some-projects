<template>
  <div :class="b()">
    <client-only>
      <swiper
        :modules="swiperModules"
        :slides-per-view="1"
        :space-between="8"
        :pagination="{ clickable: true }"
        :auto-height="true"
        :autoplay="
          autoplay
            ? { delay: autoplayDelay, disableOnInteraction: false }
            : false
        "
        :class="b('swiper')"
        @slide-change="onMainSlideChange"
      >
        <swiper-slide
          v-for="(item, index) in productStore.getProductData?.media?.mainImage"
          :key="index"
        >
          <ProductImage
            :poster="productStore.getProductData?.media?.mainImage"
            :size="ProductImageSizes.L"
            :class="b('slide-image')"
            @click="isModalOpened = true"
          />
        </swiper-slide>
      </swiper>
    </client-only>

    <p :class="b('text')">Внешний вид товара может отличаться от изображения</p>
    <template v-if="isModal">
      <ModalDialog
        v-model:show="isModalOpened"
        :view="ModalDialogViews.TERTIARY"
        mobile-display-center
      >
        <template #content>
          <client-only>
            <div :class="b('viewer')">
              <swiper
                v-if="isModalOpened"
                :modules="modalModules"
                :slides-per-view="1"
                :space-between="0"
                :pagination="{ clickable: true }"
                :initial-slide="activeIndex"
                :observer="true"
                :observe-parents="true"
                :class="b('swiper')"
                @swiper="onSwiper"
              >
                <swiper-slide
                  v-for="(item, index) in productStore.getProductData?.media
                    ?.mainImage"
                  :key="index"
                >
                  <ProductImage
                    :poster="productStore.getProductData?.media?.mainImage"
                    :size="ProductImageSizes.L"
                    :class="b('slide-image')"
                    @click="isModalOpened = true"
                  />
                </swiper-slide>
              </swiper>
            </div>
          </client-only>
        </template>
      </ModalDialog>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import type { Swiper as SwiperInstance } from 'swiper';
import type { IGalleryItem } from '~/features/mobile-slide/model';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { useStyle } from '~/shared/lib/style';
import { useProductStore } from '~/entities/product/store';
import {
  ProductImage,
  ProductImageSizes,
} from '~/features/product/card/shared/image';

const props = withDefaults(
  defineProps<{
    gallery: IGalleryItem[];
    autoplay?: boolean;
    autoplayDelay?: number;
    slideHeight?: string;
    isModal?: boolean;
  }>(),
  {
    autoplay: false,
    autoplayDelay: 4000,
    slideHeight: '360px',
    isModal: true,
  },
);
const productStore = useProductStore();
const swiperModules = [Pagination, Autoplay];
const modalModules = [Pagination];

const firstImage = computed(() => props.gallery?.[0]?.imageUrl ?? '');
const activeImg = ref(firstImage.value);

const activeIndex = computed(() => {
  const idx = props.gallery.findIndex((i) => i.imageUrl === activeImg.value);
  return idx >= 0 ? idx : 0;
});

const isModalOpened = ref(false);

function onMainSlideChange(swiper: SwiperInstance) {
  const idx = swiper?.activeIndex ?? 0;
  const item = props.gallery[idx];
  if (item) activeImg.value = item.imageUrl;
}

const swiperInst = ref<SwiperInstance | null>(null);
function onSwiper(s: SwiperInstance) {
  swiperInst.value = s;
}

watch(isModalOpened, async (open) => {
  if (open) {
    await nextTick();
    swiperInst.value?.slideTo(activeIndex.value, 0);
    swiperInst.value?.update();
  }
});

watch(
  () => props.gallery,
  (g) => {
    if (!g?.length) return;
    if (!g.some((x) => x.imageUrl === activeImg.value)) {
      activeImg.value = g[0].imageUrl;
    }
  },
  { deep: true },
);

const { b } = useStyle('mobile-slider');
</script>

<style scoped lang="scss">
$block: 'mobile-slider';

.#{$block} {
  margin-top: 12px;

  &__swiper {
    width: 100%;
  }

  &__slide-image {
    width: 100%;
    height: 360px;
    border-radius: 8px;
    object-fit: contain;
    display: block;
  }

  &__text {
    margin-top: 16px;
    color: color(dark-grey);
    font-size: 12px;
    font-weight: 400;
    line-height: 140%;
  }

  &__viewer {
    position: relative;
    width: 100%;
    max-width: 900px;
    margin: 0 auto;
    padding: 24px 56px 32px;
    box-sizing: border-box;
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
  position: static;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 12px;
}
:deep(.swiper-pagination-bullet) {
  background-color: color(lite-violet);
}
:deep(.swiper-pagination-bullet-active) {
  background-color: color(amethyst-purple);
}
</style>
