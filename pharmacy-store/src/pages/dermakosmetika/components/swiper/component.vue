<template>
  <div
    v-if="view === DermakosmetikaSliderViews.CATALOG"
    :class="b('nav-container')"
  >
    <div ref="controlLast" :class="b('circle', true)">
      <UiIcon
        :name="IconName.ARROW_DOWN"
        width="40"
        height="40"
        :class="b('arrow-icon', { type: 'last', disabled: !!isFirstSlide })"
      />
    </div>

    <div ref="controlNext" :class="b('circle', true)">
      <UiIcon
        :name="IconName.ARROW_DOWN"
        width="40"
        height="40"
        :class="b('arrow-icon', { type: 'next' })"
      />
    </div>
  </div>

  <swiper
    :modules="swiperOptions.modules"
    :class="b(true, { initialize: !initializedSwiper })"
    :navigation="withNavigation || navigationProps"
    :breakpoints="breakpoints"
    @swiper="onSwiper"
  >
    <swiper-slide
      v-for="(slide, index) in sliderItems()[view]"
      :key="index"
      :class="b('slide', { view })"
    >
      <NuxtLink :to="slide.link" :class="b('link')">
        <img :src="slide.image" alt="" :class="b('slide-image', { view })" />

        <h4 v-if="slide.title" :class="b('title')">{{ slide.title }}</h4>
      </NuxtLink>
    </swiper-slide>
  </swiper>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import { onMounted, PropType, reactive, ref } from 'vue';
import {
  NavigationOptions,
  Swiper as SwiperClass,
  SwiperOptions,
} from 'swiper/types';
import { useRuntimeConfig } from 'nuxt/app';
import { useStyle } from '@/shared/lib/style';
import {
  DermakosmetikaSliderViews,
  sliderItems,
} from '@/pages/dermakosmetika/components/swiper/model';
import { IconName, UiIcon } from '@/shared/ui/icon';

defineProps({
  view: {
    type: String as PropType<DermakosmetikaSliderViews>,
    default: DermakosmetikaSliderViews.MANUFACTURES,
  },
  breakpoints: {
    type: Object as PropType<SwiperOptions['breakpoints']>,
    default: () => ({
      1024: {
        slidesPerView: 4,
      },
      768: {
        slidesPerView: 3,
      },
      465: {
        slidesPerView: 2,
      },
      320: {
        slidesPerView: 1,
      },
    }),
  },
  withNavigation: {
    type: Boolean,
    default: () => false,
  },
});

const {
  public: { isDefaultTheme },
} = useRuntimeConfig();

onMounted(() => {
  navigationProps.prevEl = controlLast.value;
  navigationProps.nextEl = controlNext.value;
});

const initializedSwiper = ref(false);
const controlNext = ref(null);
const controlLast = ref(null);
const navigationProps = reactive<NavigationOptions>({
  nextEl: null,
  prevEl: null,
});
const isFirstSlide = ref(true);

const swiperOptions = {
  sliderPerView: 4,
  modules: [Navigation],
};

const onSwiper = (swiper: SwiperClass) => {
  isFirstSlide.value = swiper.activeIndex === 0;
};

const { b } = useStyle('dermakosmetika-swiper');
</script>

<style scoped lang="scss">
$block: dermakosmetika-swiper;

.#{$block} {
  position: relative;

  &__slide {
    &--view--manufactures {
      width: 156px;
      padding: 0 12px;
      height: 98px;

      @include small-desktop {
        width: 375px;
        padding: 0 25px;
        height: 192px;
      }
    }

    &--view--catalog {
      width: 176px;
      padding: 0 15px;

      @include small-desktop {
        width: 468px;
        padding: 0 20px;
      }
    }

    &--view--tasks,
    &--view--second-tasks {
      width: 152px;
      padding: 0 15px;
      height: fit-content;

      @include small-desktop {
        width: 346px;
        padding: 0 20px;
        height: fit-content;
      }
    }
  }

  &__slide-image {
    &--view--manufactures {
      height: 100%;
      width: 100%;
      object-fit: contain;
    }

    &--view--catalog {
      width: 100%;
      object-fit: contain;
    }

    &--view--tasks,
    &--view--second-tasks {
      width: 100%;
      object-fit: contain;
    }
  }

  &__link {
    text-decoration: none;
    color: color(black-dark);

    @include hover {
      color: color(secondary);
    }
  }

  &__title {
    @include fontBold18;
    line-height: 20px;
    text-align: center;
  }

  &__nav-container {
    width: 100%;
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    gap: 10px;
    padding-right: 10px;
  }

  &__circle {
    border: 1px solid color(grey-light-nobel);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 40px;
    height: 40px;

    @include hover {
      cursor: pointer;
      opacity: 0.7;
    }
  }

  &__arrow-icon {
    color: color(grey-light-nobel);

    &--type--last {
      transform: rotate(90deg);
    }
    &--type--next {
      transform: rotate(-90deg);
    }
  }

  &__circle--theme--gz {
    border: 1px solid color(grey-dark-silver);
    color: color(grey-dark-silver);
  }
}

.#{$block}--theme--gz {
  .#{$block} {
    &__slide--view--tasks {
      .dermakosmetika-swiper__slide-image {
        border: 1px solid color(grey-concrete);
      }
    }

    &__slide--view--second-tasks {
      .dermakosmetika-swiper__slide-image {
        border: 1px solid color(grey-concrete);
      }
    }

    &__slide--view--manufactures {
      width: 156px;
      padding: 0 12px;
      height: 76px;

      @include small-desktop {
        width: 203px;
        padding: 0 25px;
        height: 76px;
      }

      .dermakosmetika-swiper__slide-image {
        border: 1px solid color(grey-whisper);
        border-radius: 12px;
      }
    }
  }

  :deep(.swiper-button-next::after),
  :deep(.swiper-button-prev::after) {
    font-size: 13px;
    color: color(primary-hover);
    font-weight: bold;
  }

  :deep(.swiper-button-next),
  :deep(.swiper-button-prev) {
    background-color: color(white-light);
    border-radius: 50%;
    filter: drop-shadow(4px 0px 10px rgba(0, 0, 0, 0.1));
    width: 40px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
  }
}
</style>
