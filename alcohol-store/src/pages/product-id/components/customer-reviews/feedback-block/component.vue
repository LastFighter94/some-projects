<template>
  <div :class="b()">
    <client-only>
      <swiper
        ref="swiperRef"
        :modules="swiperModules"
        :slides-per-view="1"
        :space-between="8"
        :pagination="{ clickable: true }"
        :navigation="navigationOptions"
        :auto-height="true"
        :autoplay="
          autoplay
            ? { delay: autoplayDelay, disableOnInteraction: false }
            : false
        "
        :class="b('swiper')"
        :breakpoints="{
          768: { slidesPerView: 3 },
        }"
        @slide-change="onSlideChange"
        @init="onInit"
      >
        <swiper-slide v-for="item in gallery" :key="item.id">
          <ProductFeedbackCommentSlide :id="id" :item="item" />
        </swiper-slide>
      </swiper>

      <ButtonCircle
        v-show="currentSlideIndex !== 0"
        :class="`custom-swiper-button-prev-${id} custom-swiper-absolute-prev`"
        :icon="'bigArrowRight'"
        :rotate-degree="RotateDegrees.Deg180"
      />
      <ButtonCircle
        v-show="!isLastSlide"
        :class="`custom-swiper-button-next-${id} custom-swiper-absolute-next`"
        :icon="'bigArrowRight'"
      />
    </client-only>

    <div :class="b('write-all-button')">
      <UiButton
        :size="BtnSizes.Expends"
        :color="BtnColors.GhostLavender"
        name="Читать все отзывы"
        :class="b('button')"
        @click="goToFeedback"
      />
    </div>

    <ModalDialog
      v-model:show="isModalOpened"
      icon-close-top="12px"
      icon-close-right="12px"
      border-radius="16px"
    >
      <template #content>
        <client-only>
          <div :class="b('viewer')">
            <swiper
              v-if="isModalOpened"
              :modules="swiperModules"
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
                v-for="(img, idx) in modalImages"
                :key="img.id ?? idx"
              >
                <div :class="b('slide-wrap')">
                  <img
                    :src="img.imageUrl"
                    :alt="`image-${idx}`"
                    :class="b('slide-image')"
                  />
                </div>
              </swiper-slide>
            </swiper>
          </div>
        </client-only>
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { navigateTo } from 'nuxt/app';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Swiper as SwiperInstance } from 'swiper';
import { UiButton } from '~/shared/ui/ui-button/button';
import { ModalDialog } from '~/shared/ui/modal/dialog';
import { ProductFeedbackCommentSlide } from '~/pages/product-id/components/comment-slide';
import {
  feedbackGallery as defaultGallery,
  type IFeedbackGalleryItem,
  // type IFeedbackGalleryImages,
} from '~/pages/product-id/components/customer-reviews/feedback-block/model';
import { BtnSizes, BtnColors } from '~/shared/ui/ui-button/button/model';
import { useStyle } from '@/shared/lib/style';
import { useSwiper } from '~/features/composables/useSwiper.ts';
import { RotateDegrees } from '~/shared/ui/ui-button/button-circle/model.ts';
import { ButtonCircle } from '~/shared/ui/ui-button/button-circle';

const props = withDefaults(
  defineProps<{
    gallery?: IFeedbackGalleryItem[];
    autoplay?: boolean;
    autoplayDelay?: number;
    id: number;
  }>(),
  { gallery: () => defaultGallery, autoplay: false, autoplayDelay: 4000 },
);

const isModalOpened = ref(false);
const selectedItem = ref<IFeedbackGalleryItem | null>(null);
const activeImgUrl = ref<string>('');

const modalImages = computed(() => selectedItem.value?.images ?? []);
const activeIndex = computed(() => {
  const list = modalImages.value;
  const idx = list.findIndex((i) => i.imageUrl === activeImgUrl.value);
  return idx >= 0 ? idx : 0;
});

// function openModal(item: IFeedbackGalleryItem, image?: IFeedbackGalleryImages) {
//   selectedItem.value = item;
//   activeImgUrl.value = image?.imageUrl ?? item.images?.[0]?.imageUrl ?? '';
//   isModalOpened.value = true;
// }

const goToFeedback = () => {
  return navigateTo({ name: 'feedback' });
};

const swiperInst = ref<SwiperInstance | null>(null);
function onSwiper(s: SwiperInstance) {
  swiperInst.value = s;
}

const {
  swiperRef,
  currentSlideIndex,
  isLastSlide,
  onSlideChange,
  onInit,
  modules: swiperModules,
  navigationOptions,
} = useSwiper(props, {
  totalSlides: props.gallery.length,
  slidesPerBreakpoint: {
    little: 1,
    medium: 3,
    big: 4,
  },
  slidesPerView: 4,
});

const { b } = useStyle('customer-reviews-feedback-block');
</script>

<style scoped lang="scss">
$block: 'customer-reviews-feedback-block';

.#{$block} {
  position: relative;
  margin-top: 20px;

  &__write-all-button {
    @include tablet {
      width: 310px;
      margin: 0 auto;
    }
  }

  &__button {
    margin-top: 20px;
  }

  &__swiper {
    width: 100%;
  }

  &__slide-wrap {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  &__slide-image {
    max-width: 100%;
    height: 360px;
    border-radius: 8px;
    object-fit: contain;
  }
}

:deep(.swiper-pagination) {
  position: static;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 34px;
  height: 12px;
}

:deep(.swiper-pagination-bullet) {
  background-color: color(lite-violet);
}
:deep(.swiper-pagination-bullet-active) {
  background-color: color(amethyst-purple);
}

.custom-swiper-absolute-prev,
.custom-swiper-absolute-next {
  display: none;

  @include small-desktop {
    display: inherit;
    top: 40%;
    transform: translate(-50%, -50%);
    z-index: 31;
  }
}
.custom-swiper-absolute-next {
  right: -3.5%;
}
</style>
