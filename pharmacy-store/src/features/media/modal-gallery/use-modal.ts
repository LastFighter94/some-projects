import { reactive, ref } from 'vue';
import { Swiper as SwiperClass } from 'swiper/types';
import { ProductImageSizes } from '@/entities/product';
import { MediaImageCarouselSlideClickEvent } from '@/features/media/image-carousel';

interface ModalData {
  show: boolean;
  size: ProductImageSizes;
}
interface Modal {
  data: ModalData;
  action: {
    init(swiper: SwiperClass): void;
    open(slideData: MediaImageCarouselSlideClickEvent): void;
    close(): void;
  };
}

export function useModalMany<
  T extends readonly { key: string; size?: ProductImageSizes }[],
>(value: T) {
  type K = Extract<T[number]['key'], string>;

  return value.reduce(
    (prev, item) => {
      prev[item.key as K] = initModal(item.size);
      return prev;
    },
    {} as Record<K, Modal>,
  );
}
export function useModalOne(size?: ProductImageSizes) {
  return initModal(size);
}

function initModal(size?: ProductImageSizes): Modal {
  const data: ModalData = reactive({
    show: false,
    size: size || ProductImageSizes.ORIGINAL,
  });
  const swiper = ref<SwiperClass | null>(null);

  return {
    data,
    action: {
      init(mySwiper: SwiperClass) {
        swiper.value = mySwiper;
      },
      open(slideData: MediaImageCarouselSlideClickEvent) {
        data.show = true;

        if (swiper.value) {
          swiper.value.slideTo(
            typeof slideData === 'number' ? slideData : slideData.index,
          );
        }
      },
      close() {
        data.show = false;
      },
    },
  };
}
