<template>
  <div :class="b()">
    <swiper
      ref="swiperRef"
      :modules="modules"
      :slides-per-view="slidesPerView"
      :slides-per-group="slidesPerGroup"
      :navigation="navigationOptions"
      :pagination="paginationOptions"
      :class="b('swiper')"
      :autoplay="{ delay: 10000, disableOnInteraction: false }"
      :auto-height="false"
      @slide-change="onSlideChange"
      @init="onInit"
    >
      <swiper-slide
        v-for="item in favoritesWidgetOffersProducts"
        :key="item.id"
      >
        <NuxtLink
          :class="b('link')"
          :to="{ name: routerName.FAVORITES_ID, params: { id: item.id } }"
        >
          <AlcoholGallery
            variant="secondary"
            :name="item.name"
            :max-visible-products-count="item.visibleCount"
            :products="item.products"
            count
          />
        </NuxtLink>
      </swiper-slide>
    </swiper>
    <ButtonCircle
      v-show="currentSlideIndex !== 0"
      :class="`custom-swiper-button-prev-${id} custom-swiper-absolute-prev`"
      :icon="'bigArrowRight'"
      :rotate-degree="RotateDegrees.Deg180"
    />
    <ButtonCircle
      v-show="(currentSlideIndex === 0 && !isLastSlide) || !isLastSlide"
      :class="`custom-swiper-button-next-${id} custom-swiper-absolute-next`"
      :icon="'bigArrowRight'"
    />
  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '~/assets/css/swiper-pagination.scss';
import { useSwiper } from '~/features/composables/useSwiper';
import { ButtonCircle } from '~/shared/ui/ui-button/button-circle';
import { RotateDegrees } from '~/shared/ui/ui-button/button-circle/model.ts';
import { AlcoholGallery } from '~/features/alcohol-gallery';
import { favoritesWidgetOffersProducts } from '~/pages/favorites/components/widget/model';
import { routerName } from '~/router/model.ts';
import { useStyle } from '~/shared/lib/style';

const props = defineProps<{
  id: number;
}>();

const {
  swiperRef,
  currentSlideIndex,
  slidesPerView,
  slidesPerGroup,
  onSlideChange,
  isLastSlide,
  onInit,
  modules,
  navigationOptions,
  paginationOptions,
} = useSwiper(props, {
  totalSlides: 5,
  slidesPerBreakpoint: {
    little: 1,
    medium: 2,
    big: 4,
  },
  slidesPerView: 3,
});
const { b } = useStyle('favorites-carousel');
</script>

<style scoped lang="scss">
$block: 'favorites-carousel';

.#{$block} {
  max-width: 259px;
  position: relative;
  margin-top: 20px;

  @include small-desktop {
    width: 100%;
    max-width: unset;
    display: flex;
    gap: 12px;
    margin-top: 32px;
    overflow: hidden;
  }

  &__link {
    text-decoration: none;
  }

  :deep(.swiper-slide) {
    width: max-content !important;
  }

  :deep(.swiper-wrapper) {
    gap: 12px;
  }

  :deep(.button-circle) {
    top: 22px;
    @include small-desktop {
      top: 42px;
    }
  }
}
</style>
