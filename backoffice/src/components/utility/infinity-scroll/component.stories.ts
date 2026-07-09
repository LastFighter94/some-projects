import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { utilityInfinityScroll } from '@/components/utility/infinity-scroll/index.ts';
import { formButton } from '@/components/form/button';

/**
 * import { utilityInfinityScroll } from '@/components/utility/infinity-scroll';
 */
export default {
  title: 'Components / Utility / InfinityScroll',
  component: utilityInfinityScroll,
  tags: ['autodocs'],
  argTypes: {
  },
  args: { // default value
  },
} satisfies Meta<typeof utilityInfinityScroll>;

export const InfinityScroll: StoryFn<typeof utilityInfinityScroll> = (args) => ({
  components: { utilityInfinityScroll, formButton },
  setup() {
    const countItems = ref(15);
    const isMoreLoading = ref(false);

    function onScrollEnd() {
      isMoreLoading.value = true;

      setTimeout(() => {
        countItems.value += 15;
        isMoreLoading.value = false;
      }, 1500);
    }

    return {
      args,
      isMoreLoading,
      countItems,
      onScrollEnd,
    };
  },
  template: `<div>
    <utilityInfinityScroll
      v-bind="args"
      :is-more-loading="isMoreLoading"
      @scroll-end="onScrollEnd">
      <div
        v-for="n in countItems"
        :key="n"
        style="height: 80px; background: #dedede; margin-bottom: 14px; padding: 20px"
      >
        Infinity Block #{{ n }}
      </div>
    </utilityInfinityScroll>
  </div>`,
});
