<template>
  <div :class="b(true)">
    <div :class="b('header')" @click="isOpen = !isOpen">
      <p :class="b('label')">{{ footerDataItem.title }}</p>
      <component
        :is="isOpen ? SvgIcons.svgMinus : SvgIcons.svgPlus"
        :class="b('icon')"
      />
    </div>
    <transition name="accordion" @enter="onEnter" @leave="onLeave">
      <div v-if="isOpen" ref="bodyRef" :class="b('body')">
        <div v-for="item in footerDataItem.links" :key="item.text">
          <NuxtLink :class="b('item')" :to="item.link">
            {{ item.text }}
          </NuxtLink>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, type PropType } from 'vue';
import { useStyle } from '~/shared/lib/style';
import { SvgIcons } from '~/shared/ui/svg/model.ts';
import { type IFooterData } from '~/features/footer';

defineProps({
  footerDataItem: {
    type: Object as PropType<IFooterData>,
    default: () => {},
  },
});

const isOpen = ref(false);
const bodyRef = ref<HTMLElement | null>(null);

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

const { b } = useStyle('accordion');
</script>

<style scoped lang="scss">
$block: 'accordion';

.#{$block} {
  &__header {
    display: flex;
    padding: 14px 0;
    justify-content: space-between;
    align-items: flex-start;
    align-self: stretch;
    border-bottom: 1px solid color(amethyst-purple);
  }

  &__label {
    color: color(amethyst-purple);
    font-weight: 600;
    line-height: 140%;
  }

  &__icon {
    width: 20px;
    height: 20px;
    color: color(amethyst-purple);
  }

  &__body {
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__item {
    color: color(dark-grey);
    font-weight: 500;
    line-height: 140%;
    text-decoration: none;
  }
}

.accordion-enter-active,
.accordion-leave-active {
  transition: max-height 0.3s ease-in-out;
  overflow: hidden;
}
</style>
