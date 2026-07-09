<template>
  <div :class="b(true)">
    <div :class="b('container')">
      <div :class="b('title-container')">
        <p :class="b('title')">
          ПЕРЕДОВЫЕ ФОРМУЛЫ.
          <span :class="b('title-wrap')">ЭФФЕКТИВНАЯ ЗАЩИТА</span>
        </p>
      </div>
      <div :class="b('promo')">
        <img :class="b('hand-image')" :src="HandImage" alt="hand" />
        <MarqueeBanner
          :class="b('banner')"
          text="ДЕРМАТОЛОГИ РЕКОМЕНДУЮТ"
          with-sup-asterisk
        />
      </div>
      <div :class="b('filters')">
        <UiContainer>
          <UtilityReel drag-to-scroll>
            <EffectiveFilter
              v-for="(filter, index) in effectiveFilterOptions"
              :key="filter.id"
              :class="b('reel')"
              :image-url="filter.imageUrl"
              :text="filter.text"
              :is-active="activeIndex === index"
              @select-filter="setActive(index)"
            />
          </UtilityReel>
        </UiContainer>
      </div>
      <UiContainer>
        <div :class="b('items')">
          <swiper :modules="swiperOptions.modules" slides-per-view="auto">
            <swiper-slide
              v-for="(item, index) in filteredContent"
              :key="index"
              :class="b('slide')"
            >
              <img
                :src="item.contentImageUrl"
                :class="b('items-image')"
                alt="image"
              />
            </swiper-slide>
          </swiper>
        </div>
      </UiContainer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { useStyle } from '@/shared/lib/style';
import { UtilityReel } from '@/shared/ui/utility/reel';
import { EffectiveFilter } from '@/pages/posovetudermatologa/components/effective-security/components/effective-filter';
import { MarqueeBanner } from '@/pages/posovetudermatologa/components/marquee-banner';
import HandImage from '@/public/placeholder/gz/effective-security/hand-promo.png';
import { UiContainer } from '@/shared/ui/blocks/container';
import {
  effectiveFilterImages,
  effectiveFilterOptions,
} from '@/pages/posovetudermatologa/components/effective-security/module';

const activeIndex = ref<number | null>(0);

const swiperOptions = {
  modules: [Navigation],
  centeredSlides: true,
};

function setActive(index: number) {
  activeIndex.value = index;
}

const filteredContent = computed(() => {
  if (activeIndex.value === null) return [];
  return effectiveFilterImages.value[activeIndex.value] || [];
});

const { b } = useStyle('effective-security');
</script>

<style scoped lang="scss">
$block: 'effective-security';

.#{$block} {
  &__container {
    padding-top: 57px;

    @include tablet {
      margin-top: 96px;
      padding-bottom: 50px;
      padding-top: 111px;
      border: 1px solid color(silver-haze);
      background-color: color(frosted-pearl);
      border-radius: 58px;
    }
  }

  &__reel {
    justify-content: center;
  }

  &__title {
    font-size: 30px;
    font-weight: 400;
    padding: 0 5px;
    white-space: nowrap;
    letter-spacing: -1px;
    text-align: center;

    @include tablet {
      white-space: unset;
      font-size: 65px;
      font-weight: 400;
    }
  }

  &__title-wrap {
    display: block;
    @include tablet {
      display: inline-block;
    }
  }

  &__promo {
    position: relative;
    padding-top: 55px;

    @include tablet {
      padding-top: 0;
    }
  }

  &__hand-image {
    position: absolute;
    top: -27px;
    z-index: 1;

    @include tablet {
      width: 174px;
      top: -345px;
    }

    @include desktop {
      width: 174px;
      top: -270px;
    }
  }

  &__filters {
    margin-top: 20px;

    @include tablet {
      display: flex;
      justify-content: center;
    }
  }

  &__items {
    padding-top: 53px;

    @include tablet {
      padding-top: 85px;
    }
  }

  &__items-image {
    width: 100%;
    max-height: 243px;
    margin-left: 5px;

    @include tablet {
      max-width: 465px;
      max-height: 318px;
      width: 100%;
    }
  }

  &__banner {
    display: flex;
    align-items: flex-end;
  }

  &__slide {
    max-width: 324px;

    @include tablet {
      max-width: 465px;
      cursor: grab;

      &:active {
        cursor: grabbing;
      }
    }
  }
}
</style>
