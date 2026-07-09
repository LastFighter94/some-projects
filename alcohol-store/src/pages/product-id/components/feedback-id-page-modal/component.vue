<template>
  <div :class="b()">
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
          <swiper-slide v-for="item in galleryItems" :key="item.id">
            <div :class="b('slide-wrap')">
              <img
                :class="b('slide-image')"
                :src="item.imageUrl"
                :alt="`image-${item.id}`"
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
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper/types';
import { ButtonCircle } from '~/shared/ui/ui-button/button-circle';
import { RotateDegrees } from '~/shared/ui/ui-button/button-circle/model.ts';
import { useStyle } from '~/shared/lib/style';
import type { IFeedbackGalleryImages } from '~/pages/product-id/components/feedback-gallery-modal/component.vue';

const props = withDefaults(
  defineProps<{
    galleryItems: IFeedbackGalleryImages[];
    startImage?: IFeedbackGalleryImages;
  }>(),
  {
    startImage: undefined,
  },
);

const swiperModules = [Navigation, Pagination, Autoplay];

const navigationOptions = {
  prevEl: '.custom-swiper-absolute-prev',
  nextEl: '.custom-swiper-absolute-next',
} as const;

const activeIndex = computed(() =>
  Math.max(
    0,
    props.galleryItems.findIndex(
      (i) => i.imageUrl === props.startImage?.imageUrl,
    ),
  ),
);

const swiperInst = ref<SwiperInstance | null>(null);
function onSwiper(s: SwiperInstance) {
  swiperInst.value = s;
}

const { b } = useStyle('feedback-id-page-modal');
</script>

<style scoped lang="scss">
$block: 'feedback-id-page-modal';

.#{$block} {
  width: 100%;

  &__viewer {
    position: relative;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__slide-wrap {
    width: 343px;
    height: 480px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__slide-image {
    width: 100%;
    height: 100%;
  }
}

.custom-swiper-absolute-prev,
.custom-swiper-absolute-next {
  display: none;

  @include small-desktop {
    display: block;
  }
}

:deep(.swiper-slide) {
  @include small-desktop {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

:deep(.swiper-pagination) {
  position: unset;
  margin-top: 80px;

  @include small-desktop {
    margin-top: 10px;
  }
}
</style>
