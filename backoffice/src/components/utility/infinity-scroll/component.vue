<template>
  <div :class="b()">
    <div :class="b('content')">
      <uiLoader
        v-if="isLoading"
        :class="b('absolute-loader')"
        :size="30"
      />
      <div :class="b('slot-content', { loading: isLoading })">
        <slot />
      </div>
    </div>

    <utilityIntersectionObserver
      v-if="listenScroll"
      check-if-intersecting
      @intersect="onIntersect">
      <div :class="b('bottom-container', { loading: isMoreLoading })">
        <uiLoader
          v-if="isMoreLoading"
          :class="b('bottom-loader')"
          :size="25"
        />
      </div>
    </utilityIntersectionObserver>
  </div>
</template>

<script setup lang="ts">
import { useStyle } from '@/utils/style.ts';
import { uiLoader } from '@/components/ui/loader';
import { utilityIntersectionObserver } from '@/components/utility/intersection-observer';
import { UtilityInfinityScrollEvents } from '@/components/utility/infinity-scroll/model.ts';

const emit = defineEmits(Object.values(UtilityInfinityScrollEvents));

const props = defineProps({
  /**
   * Лоадер на весь контент
   */
  isLoading: {
    type: Boolean,
    default: false,
  },
  /**
   * Лоадер в конце блока (показывает статус что идет подгрузка списка)
   */
  isMoreLoading: {
    type: Boolean,
    default: false,
  },
  /**
   * Слушать скролл
   */
  listenScroll: {
    type: Boolean,
    default: true,
  },
});

const { b } = useStyle('utility-infinity-scroll');

function onIntersect() {
  if (props.isLoading || props.isMoreLoading) {
    return;
  }

  emit(UtilityInfinityScrollEvents.scrollEnd);
}
</script>

<style scoped lang="scss">
.utility-infinity-scroll {
  display: block;

  &__content {
    position: relative;
  }

  &__slot-content {
    transition: opacity 0.25s;

    &--loading {
      opacity: 0.6;
      pointer-events: none;
    }
  }

  &__bottom-container {
    display: flex;
    justify-content: center;
    transition: opacity 0.15s;
    border-radius: 10px;
    box-shadow: 0 0 0 1px #f1f1f1;
    opacity: 0;

    &--loading {
      opacity: 1;
    }
  }

  &__absolute-loader {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: color(primary-blue);
  }

  &__bottom-loader {
    color: color(primary-blue);
    margin: 5px;
  }
}
</style>
