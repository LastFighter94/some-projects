import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { UtilityInfinityScroll } from '@/shared/ui/utility/infinity-scroll/index.ts';

/**
 * import { UtilityInfinityScroll } from '@/components/utility/infinity-scroll';
 */
export default {
  title: 'Shared / Utility / InfinityScroll',
  component: UtilityInfinityScroll,
  tags: ['autodocs'],
  argTypes: {},
  args: {
    // default value
  },
} satisfies Meta<typeof UtilityInfinityScroll>;

export const InfinityScroll: StoryFn<typeof UtilityInfinityScroll> = (
  args,
) => ({
  components: { UtilityInfinityScroll },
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
    <UtilityInfinityScroll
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
    </UtilityInfinityScroll>
  </div>`,
});
