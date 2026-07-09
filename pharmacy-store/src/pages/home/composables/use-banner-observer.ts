import { ref } from 'vue';
import { Swiper as SwiperClass } from 'swiper/types';
import { BannerSection } from '@/entities/banner';
import { gtmEvent } from '@/features/analytics/gtm';

export function useBannerObserver(mainSlider: BannerSection[]) {
  const observer = ref<IntersectionObserver | null>(null);
  const activeIndex = ref<number>(0);

  function onSlideChange(swiper: SwiperClass) {
    const activeSlide = swiper.slides[swiper.activeIndex];

    activeIndex.value = swiper.activeIndex;

    if (observer.value) {
      // Перед добавлением нового наблюдения удаляем старое
      observer.value.takeRecords(); // Очищает буфер обработанных записей
      observer.value.observe(activeSlide);
    }
  }

  function onInitSwiper(swiper: SwiperClass) {
    const activeSlide = swiper.slides[swiper.activeIndex];

    initObserver();

    if (activeSlide && observer.value) {
      observer.value.observe(activeSlide);
    }
  }

  function sendEvent() {
    const activeSlide = mainSlider[activeIndex.value];

    if (activeSlide) {
      gtmEvent.promoView(activeSlide, activeIndex.value);
    }
  }

  function initObserver() {
    if (observer.value) {
      return;
    }

    observer.value = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && observer.value) {
            sendEvent();
            observer.value.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );
  }

  return {
    onSlideChange,
    initObserver,
    onInitSwiper,
  };
}
