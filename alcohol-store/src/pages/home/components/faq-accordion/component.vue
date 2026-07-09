<template>
  <div :class="b(true)">
    <div :class="b('header', { active: isOpen })" @click="isOpen = !isOpen">
      <p :class="b('label', { active: isOpen })">
        {{ questionDataItem.questionText }}
      </p>
      <component
        :is="isOpen ? SvgIcons.svgMinus : SvgIcons.svgPlus"
        :class="b('icon', { active: isOpen })"
      />
    </div>
    <transition name="accordion-faq" @enter="onEnter" @leave="onLeave">
      <div v-if="isOpen" ref="accordionFaqBodyRef" :class="b('body')">
        {{ questionDataItem.answer }}
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, type PropType } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { SvgIcons } from '~/shared/ui/svg/model.ts';
import type { IQuestionData } from '~/pages/home/components/model.ts';

defineProps({
  questionDataItem: {
    type: Object as PropType<IQuestionData>,
    default: () => {},
  },
});

const isOpen = ref(false);
const accordionFaqBodyRef = ref<HTMLElement | null>(null);

const onEnter = (el: Element) => {
  const elRef = el as HTMLElement;
  elRef.style.maxHeight = '0px';
  elRef.style.overflow = 'hidden';
  void elRef.offsetHeight;
  elRef.style.transition = 'max-height 0.3s ease-in-out';
  elRef.style.maxHeight = `${elRef.scrollHeight}px`;
};

const onLeave = (el: Element) => {
  const elRef = el as HTMLElement;
  elRef.style.maxHeight = `${elRef.scrollHeight}px`;
  void elRef.offsetHeight;
  elRef.style.transition = 'max-height 0.3s ease-in-out';
  elRef.style.maxHeight = '0px';
};

const { b } = useStyle('faq-accordion');
</script>

<style scoped lang="scss">
$block: 'faq-accordion';

.#{$block} {
  font-family: Manrope, serif;
  margin-bottom: 8px;

  &__header {
    display: flex;
    padding: 12px 20px;
    align-items: center;
    gap: 8px;
    align-self: stretch;
    border-radius: 12px;
    background: color('light-grey');
    justify-content: space-between;

    &--active {
      background-color: color('grey-tab');
    }
  }

  &__label {
    color: color('text-pr');
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 16px;
    font-style: normal;
    font-weight: 600;
    line-height: 120%; /* 19.2px */

    &--active {
      color: color('white');
    }
  }

  &__icon {
    display: flex;
    width: 20px;
    height: 20px;
    color: color('text-pr');
    flex-shrink: 0;

    &--active {
      color: color('white');
    }
  }

  &__body {
    display: flex;
    padding: 16px 20px;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    align-self: stretch;
    border-radius: 16px;
    background: color('light-grey');

    color: color('dark-grey');
    /* Mobile/Medium_14 140% */
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 140%; /* 19.6px */
    margin-top: 8px;
  }
}

.accordion-faq-enter-active,
.accordion-faq-leave-active {
  transition: max-height 0.3s ease-in-out;
  overflow: hidden;
}
</style>
