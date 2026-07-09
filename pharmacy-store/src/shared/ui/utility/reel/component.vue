<template>
  <div :class="b()">
    <div
      ref="container"
      class="utility-reel__wrapper"
      :style="`${paddingRight ? `padding-right: ${paddingRight}px` : ''}`"
      :class="wrapperClasses"
      @scroll="onScroll"
    >
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, nextTick } from 'vue';
import throttle from 'lodash/throttle';
import { useStyle } from '@/shared/lib/style.ts';

const props = defineProps({
  /**
   * Величина отступа между слайдами
   * @values none, xsmall, small, medium, large, xlarge
   */
  gap: {
    type: String,
    default: 'medium',
    validator: (value) =>
      ['none', 'xsmall', 'small', 'medium', 'large', 'xlarge'].includes(
        value as string,
      ),
  },
  /**
   * Величина внешних отрицательных отступов
   * @values none, xsmall, small, medium, large, xlarge
   */
  outerGap: {
    type: String,
    default: 'none',
    validator: (value) =>
      ['none', 'xsmall', 'small', 'medium', 'large', 'xlarge'].includes(
        value as string,
      ),
  },
  /**
   * CSS поведение scroll-snap
   */
  scrollSnap: {
    type: Boolean,
    default: false,
  },
  /**
   * Обновляться по изменению MutationObserver
   */
  observeMutation: {
    type: Boolean,
    default: false,
  },
  /**
   * Класс для внутреннего элемента обертки
   */
  containerClass: {
    type: String,
    default: '',
  },
  /**
   * "drag-to-scroll" пролистывание зажатием мышки
   */
  dragToScroll: {
    type: Boolean,
    default: false,
  },
  /**
   * Скроллинг кликнутого элемента в середину контейнера (для работы у элементов необходимо наличие data-атрибута is-tab-item)
   * @type Boolean
   */
  scrollToClickedElement: {
    type: Boolean,
    default: false,
  },
  /**
   * Скроллинг активного элемента по индексу (для работы у элементов необходимо наличие data-атрибута is-tab-item)
   * @type Number
   */
  initialIndexActiveElement: {
    type: Number,
    default: undefined,
  },
  /**
   * Добавляет отступ справа
   */
  paddingRight: {
    type: Number,
    default: 0,
  },
});

const block = 'utility-reel';
const { b } = useStyle(block);

const container = ref<HTMLDivElement | null>(null);
const gapPixels = ref<number | null>(null);
const elementWidth = ref<number | null>(null);
const countInView = ref<number | null>(null);
const viewOffset = ref(10);
const observer = ref<MutationObserver | null>(null);

const wrapperClasses = computed(() => {
  return [
    {
      [`${block}__wrapper--gap-${props.gap}`]: props.gap !== 'none',
      [`${block}__wrapper--outer-gap ${block}__wrapper--outer-gap-${props.outerGap}`]:
        props.outerGap !== 'none',
      [`${block}__wrapper--scroll-snap`]: props.scrollSnap,
    },
    props.containerClass,
  ];
});

onMounted(() => {
  calculateStaff();
  if (props.observeMutation) {
    setObserver();
  }

  if (shouldInitDragToScroll() || props.scrollToClickedElement) {
    (container.value as HTMLDivElement).addEventListener(
      'mousedown',
      onMouseDown,
    );
  }

  if (typeof props.initialIndexActiveElement !== 'undefined') {
    scrollToActiveElement();
  }
});

onBeforeUnmount(() => {
  if (props.observeMutation) {
    observer.value?.disconnect();
  }

  if (shouldInitDragToScroll() || props.scrollToClickedElement) {
    (container.value as HTMLDivElement).removeEventListener(
      'mousedown',
      onMouseDown,
    );
  }
});

const onScroll = throttle(() => {
  // this.$emit('scroll', e)
});

function calculateStaff() {
  calculateGap();
  calculateElementWidth();
  calculateCountInView();
}

function processScrollToTarget(
  target: HTMLDivElement,
  behavior: ScrollBehavior = 'smooth',
) {
  if (target) {
    const scrollLeft: number =
      target.offsetLeft -
      ((container.value as HTMLDivElement).clientWidth - target.clientWidth) /
        2;

    (container.value as HTMLDivElement).scrollTo({
      left: scrollLeft,
      behavior,
    });
  }
}

function calculateGap() {
  const gapCssValue = getComputedStyle(
    container.value as HTMLDivElement,
  ).getPropertyValue('--tp-reel-gap');
  gapPixels.value = Number(gapCssValue.trim().slice(0, -2));
}

function calculateElementWidth() {
  const cnt = container.value as HTMLDivElement;
  const first = cnt.firstChild as HTMLDivElement;

  elementWidth.value = first?.clientWidth || 0;
}

function calculateCountInView() {
  const offset =
    (container.value as HTMLDivElement).offsetWidth +
    (gapPixels.value || 0) +
    viewOffset.value;
  const elementSpace = (elementWidth.value || 0) + (gapPixels.value || 0);
  countInView.value = Math.floor(offset / elementSpace);
}

function setObserver() {
  observer.value = new MutationObserver(() => {
    calculateStaff();
  });

  observer.value.observe(container.value as HTMLDivElement, {
    childList: true,
  });
}

function shouldInitDragToScroll() {
  return props.dragToScroll; // && !isTouchDevice()
}

let pos = { left: 0, x: 0 };
function onMouseDown(e: MouseEvent) {
  if (props.dragToScroll) {
    (container.value as HTMLDivElement).style.scrollBehavior = 'unset';
    (container.value as HTMLDivElement).style.userSelect = 'none';

    pos = {
      left: (container.value as HTMLDivElement).scrollLeft,
      // Текущие координаты мыши
      x: e.clientX,
    };

    document.addEventListener('mousemove', onMouseMove);
  }

  document.addEventListener('mouseup', onMouseUp);
}

function onMouseMove(e: MouseEvent) {
  // На сколько сдвинули курсор
  const mouseDX = e.clientX - pos.x;
  // Меняем позицию скролла
  (container.value as HTMLDivElement).scrollLeft = pos.left - mouseDX;

  // чтобы не сработали клики когда мы закончим двигать мышкой
  if (Math.abs(mouseDX) > 20) {
    (container.value as HTMLDivElement).style.pointerEvents = 'none';
  }
}

function onMouseUp(e: MouseEvent) {
  if (props.dragToScroll) {
    (container.value as HTMLDivElement).style.removeProperty('scroll-behavior');
    (container.value as HTMLDivElement).style.removeProperty('user-select');
    (container.value as HTMLDivElement).style.removeProperty('pointer-events');
    document.removeEventListener('mousemove', onMouseMove);
  }

  document.removeEventListener('mouseup', onMouseUp);

  if (props.scrollToClickedElement) {
    let targetTabItem;
    const elements = e.composedPath();

    // eslint-disable-next-line no-restricted-syntax
    for (const element of elements) {
      // eslint-disable-next-line
      if (
        typeof (element as HTMLDivElement).hasAttribute === 'function' &&
        (element as HTMLDivElement).hasAttribute('is-tab-item')
      ) {
        targetTabItem = element;
        break;
      }
    }

    if (targetTabItem) {
      processScrollToTarget(targetTabItem as HTMLDivElement);
    }
  }
}

function scrollToActiveElement() {
  const index = props.initialIndexActiveElement as number;

  const elements = (container.value as HTMLDivElement).querySelectorAll(
    '[is-tab-item]',
  );

  if (!elements.length || !elements[index]) {
    return;
  }

  nextTick(() => {
    processScrollToTarget(elements[index] as HTMLDivElement, 'instant');
  });
}
</script>

<style scoped lang="scss">
.utility-reel {
  position: relative;

  &__wrapper {
    overflow-x: auto;
    overflow-y: hidden;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
    display: flex;
    scrollbar-width: none;

    &--inline-arrows {
      margin: 0 36px;
    }

    &--scroll-snap {
      scroll-snap-type: x mandatory;
      scroll-padding: 50%;

      > :deep(*) {
        scroll-snap-align: center;
      }
    }

    &::-webkit-scrollbar {
      display: none;
    }

    > :deep(*) {
      flex-shrink: 0;
    }

    > :deep(* + *) {
      margin-left: var(--tp-reel-gap);
    }

    &--gap-xlarge {
      --tp-reel-gap: 30px;
    }

    &--gap-large {
      --tp-reel-gap: 24px;
    }

    &--gap-medium {
      --tp-reel-gap: 18px;
    }

    &--gap-small {
      --tp-reel-gap: 12px;
    }

    &--gap-xsmall {
      --tp-reel-gap: 6px;
    }

    &--outer-gap {
      margin-left: calc(-1 * var(--outer-gap));
      margin-right: calc(-1 * var(--outer-gap));

      &::after {
        content: '';
        flex: 1 0 var(--outer-gap);
      }

      > :deep(*):first-child {
        margin-left: var(--outer-gap);
      }
    }

    &--outer-gap-xlarge {
      --outer-gap: 30px;
    }

    &--outer-gap-large {
      --outer-gap: 24px;
    }

    &--outer-gap-medium {
      --outer-gap: 18px;
    }

    &--outer-gap-small {
      --outer-gap: 12px;
    }

    &--outer-gap-xsmall {
      --outer-gap: 6px;
    }
  }
}
</style>
