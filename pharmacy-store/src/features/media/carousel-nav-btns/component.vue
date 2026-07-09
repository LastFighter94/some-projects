<template>
  <div :class="b('control')">
    <ClientOnly>
      <div :id="navigationId.last" :class="b('control-btn', { type: 'last' })">
        <UiIcon :name="IconName.ARROW_RIGHT_SMALL" width="14" height="34" />
      </div>
      <div :id="navigationId.next" :class="b('control-btn', { type: 'next' })">
        <UiIcon :name="IconName.ARROW_RIGHT_SMALL" width="14" height="34" />
      </div>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, reactive } from 'vue';
import { NavigationOptions } from 'swiper/types';
import 'swiper/scss';
import { useStyle } from '@/shared/lib/style';
import { IconName, UiIcon } from '@/shared/ui/icon';

const carouselId = initNewCarouselId();
const navigationId = reactive({
  next: `next_${carouselId}`,
  last: `last_${carouselId}`,
});

const props = defineProps({
  tabId: String,
});

const navigationProps = defineModel<NavigationOptions>({
  default: {
    nextEl: null,
    prevEl: null,
  },
  required: true,
});

onMounted(() => {
  updateNavigationId();

  nextTick(() => {
    navigationProps.value.nextEl = document.getElementById(navigationId.next);
    navigationProps.value.prevEl = document.getElementById(navigationId.last);
  });
});

const { b } = useStyle('carousel-nav-buttons');

function initNewCarouselId() {
  return (Math.random() * 6000).toFixed();
}
function updateNavigationId() {
  const carouselId = initNewCarouselId();

  navigationId.last = `last_${carouselId}`;
  navigationId.next = `next_${carouselId}`;
}
</script>

<style scoped lang="scss">
$block: 'carousel-nav-buttons';

.#{$block} {
  &__control {
    display: none;
    align-items: center;
    gap: 8px;
    -webkit-tap-highlight-color: transparent;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    -khtml-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;

    @include small-desktop {
      display: flex;
    }
  }

  &__control-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    color: color(grey-nobel);
    border: 1px solid color(grey-nobel);
    border-radius: 50%;
    cursor: pointer;
    transition: 0.3s ease;

    &:hover:not(.swiper-button-disabled) {
      color: color(black-dark);
      background-color: color(grey-concrete);
      border-color: color(grey-concrete);
    }

    &--type--last {
      transform: rotate(180deg);
    }

    &.swiper-button-disabled {
      color: color(grey-whisper);
      border-color: color(grey-whisper);
      cursor: not-allowed;
    }
  }
}
</style>
