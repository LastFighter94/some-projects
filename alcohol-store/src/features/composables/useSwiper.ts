import { ref, computed, onMounted, onUnmounted } from 'vue';
import type {
  NavigationOptions,
  PaginationOptions,
  Swiper as SwiperClass,
} from 'swiper/types';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

export type SlidesPerBreakpoint = {
  little: number;
  medium: number;
  big: number;
};

export function useSwiper(
  props: { id: number },
  options: {
    totalSlides: number;
    slidesPerBreakpoint: SlidesPerBreakpoint;
    slidesPerView: number;
  },
) {
  const swiperRef = ref<SwiperClass | null>(null);
  const currentSlideIndex = ref(0);

  const slidesPerView = ref(options.slidesPerView);
  const slidesPerGroup = ref(options.slidesPerView);

  function onSlideChange(swiper: SwiperClass) {
    currentSlideIndex.value = swiper.realIndex;
  }

  function updateSlidesCount() {
    const width = window.innerWidth;

    if (width < 768) {
      slidesPerView.value = options.slidesPerBreakpoint.little;
      slidesPerGroup.value = options.slidesPerBreakpoint.little;
    } else if (width < 1192) {
      slidesPerView.value = options.slidesPerBreakpoint.medium;
      slidesPerGroup.value = options.slidesPerBreakpoint.medium;
    } else {
      slidesPerView.value = options.slidesPerBreakpoint.big;
      slidesPerGroup.value = options.slidesPerBreakpoint.big;
    }
  }

  onMounted(() => {
    window.addEventListener('resize', updateSlidesCount);
    updateSlidesCount();
  });

  onUnmounted(() => {
    window.removeEventListener('resize', updateSlidesCount);
  });

  const isLastSlide = computed(() => {
    const lastSlideIndex = options.totalSlides - slidesPerView.value;
    return currentSlideIndex.value >= lastSlideIndex;
  });

  function onInit(swiper: SwiperClass) {
    swiperRef.value = swiper;
  }

  const modules = [Navigation, Pagination, Autoplay];

  const navigationOptions: NavigationOptions = {
    nextEl: `.custom-swiper-button-next-${props.id}`,
    prevEl: `.custom-swiper-button-prev-${props.id}`,
  };

  const paginationOptions: PaginationOptions = {
    clickable: true,
    el: `.swiper-pagination--primary-${props.id}`,
  };

  return {
    swiperRef,
    currentSlideIndex,
    slidesPerView,
    slidesPerGroup,
    onSlideChange,
    updateSlidesCount,
    isLastSlide,
    onInit,
    modules,
    navigationOptions,
    paginationOptions,
  };
}
