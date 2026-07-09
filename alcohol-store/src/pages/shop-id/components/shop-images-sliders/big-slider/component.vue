<template>
  <div :class="b()">
    <ModalDialog
      v-model:show="isModalOpened"
      :view="ModalDialogViews.TERTIARY"
      :dark-opacity="true"
      :inherit-bg-container="true"
      :max-width="'100%'"
      :custom-exit="true"
      mobile-display-center
    >
      <template #content>
        <client-only>
          <div :class="b('viewer')">
            <div :class="b('icon-exit-wrapper')">
              <ButtonCircle
                :icon="'exit'"
                :btn-size="BtnCircleSizes.Small"
                @click="isModalOpened = false"
              />
            </div>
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
              <swiper-slide v-for="item in galleryItems" :key="item.id">
                <div :class="b('slide-wrap')">
                  <img
                    :src="mockImgShopBig"
                    alt="image"
                    style="border-radius: 16px; height: 600px"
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
import { ref, computed, watch, nextTick } from 'vue';

import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper/types';
import { ModalDialog, ModalDialogViews } from '~/shared/ui/modal/dialog';
import { ButtonCircle } from '~/shared/ui/ui-button/button-circle';
import {
  BtnCircleSizes,
  RotateDegrees,
} from '~/shared/ui/ui-button/button-circle/model.ts';
import { useStyle } from '~/shared/lib/style';
import image from '~/assets/images/product/image.png';
import img from '~/assets/images/product/img.png';
import img1 from '~/assets/images/product/img1.png';
import img2 from '~/assets/images/product/img2.png';
import img3 from '~/assets/images/product/img3.png';
import img4 from '~/assets/images/product/img4.png';
import mockImgShopBig from '~/assets/images/shopinfo/shop-info-big-img.png';

const { b } = useStyle('product-slider');

const swiperModules = [Navigation, Pagination, Autoplay];

const props = defineProps({
  modelValue: Boolean, // or isShowShopImageBigSlider if you prefer
});

const emit = defineEmits(['update:modelValue']);

const isModalOpened = ref(props.modelValue);

watch(
  () => props.modelValue,
  (val) => {
    isModalOpened.value = val;
  },
);

watch(isModalOpened, (val) => {
  emit('update:modelValue', val);
});

const navigationOptions = {
  prevEl: '.custom-swiper-absolute-prev',
  nextEl: '.custom-swiper-absolute-next',
} as const;

const galleryItems = [
  { id: 0, imageUrl: img },
  { id: 1, imageUrl: img1 },
  { id: 2, imageUrl: img2 },
  { id: 3, imageUrl: img3 },
  { id: 4, imageUrl: img4 },
  { id: 5, imageUrl: img4 },
  { id: 6, imageUrl: img4 },
  { id: 7, imageUrl: img4 },
];

const activeImg = ref(image);

const activeIndex = computed(() =>
  Math.max(
    0,
    galleryItems.findIndex((i) => i.imageUrl === activeImg.value),
  ),
);

const swiperInst = ref<SwiperInstance | null>(null);
function onSwiper(s: SwiperInstance) {
  swiperInst.value = s;
}

watch(isModalOpened, async (open) => {
  if (open) {
    await nextTick();
    swiperInst.value?.slideTo(activeIndex.value, 0);
    swiperInst.value?.update();
    swiperInst.value?.autoplay?.start();
  } else {
    swiperInst.value?.autoplay?.stop();
  }
});
</script>

<style scoped lang="scss">
$block: 'product-slider';

.#{$block} {
  margin-top: 32px;
  display: none;

  @include tablet {
    display: flex;
  }

  &__slide {
    display: flex;
    gap: 20px;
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
    flex-direction: column;
  }

  &__swiper {
    width: 100%;
    max-width: 820px;
    border-radius: 16px;
  }

  &__slide-wrap {
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  &__slide-image {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    display: block;
  }

  &__icon-exit-wrapper {
    display: flex;
    width: 100%;
    justify-content: end;
    max-width: 900px;
  }
}

:deep(.swiper-pagination) {
  display: none;
}
</style>
