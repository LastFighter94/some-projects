<template>
  <div :class="b()">
    <client-only>
      <div :class="b('viewer')">
        <swiper
          :modules="swiperModules"
          :slides-per-view="1"
          :space-between="0"
          :navigation="navigationOptions"
          :autoplay="{ delay: 4000, disableOnInteraction: false }"
          :initial-slide="startIndex"
          :class="b('swiper')"
          @swiper="onSwiper"
        >
          <swiper-slide v-for="(item, idx) in licensesData" :key="idx">
            <div :class="b('slide-wrap')">
              <img :class="b('slide-image')" :src="item.image" alt="" />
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
import { ref, watch, nextTick } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper/types';
import { useStyle } from '~/shared/lib/style';
import { licensesData } from '~/pages/licenses/components/license-gallery/model';
import { ButtonCircle } from '~/shared/ui/ui-button/button-circle';
import { RotateDegrees } from '~/shared/ui/ui-button/button-circle/model';

const props = defineProps<{
  startIndex: number;
  show: boolean;
}>();

const { b } = useStyle('licenses-slide');

const swiperModules = [Navigation, Pagination, Autoplay];

const navigationOptions = {
  prevEl: '.custom-swiper-absolute-prev',
  nextEl: '.custom-swiper-absolute-next',
} as const;

const swiperInst = ref<SwiperInstance | null>(null);

function onSwiper(instance: SwiperInstance) {
  swiperInst.value = instance;
}

watch(
  () => props.show,
  async (visible) => {
    if (!visible) {
      swiperInst.value?.autoplay?.stop();
      return;
    }

    await nextTick();

    swiperInst.value?.slideTo(props.startIndex, 0);
    swiperInst.value?.update();
    swiperInst.value?.autoplay?.start();
  },
  { immediate: true },
);
</script>

<style scoped lang="scss">
$block: 'licenses-slide';

.#{$block} {
  &__viewer {
    position: relative;
    max-width: 375px;
    height: 100%;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;

    @include small-desktop {
      max-width: unset;
      width: 100%;
      padding: 24px 56px 32px;
    }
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
    max-width: 375px;
    max-height: 100%;
    object-fit: contain;
    display: block;

    @include small-desktop {
      max-width: 100%;
    }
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

.custom-swiper-absolute-prev,
.custom-swiper-absolute-next {
  display: none;

  @include small-desktop {
    display: block;
  }
}

.custom-swiper-absolute-prev {
  right: 10px;
}

.custom-swiper-absolute-next {
  right: 20px;
}
</style>
