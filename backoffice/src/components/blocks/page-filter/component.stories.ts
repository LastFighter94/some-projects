import type { Meta, StoryFn } from '@storybook/vue3';
import { blockPageFilter } from '@/components/blocks/page-filter/index.ts';

/**
 * import { blockPageFilter } from '@/components/blocks/page-filter';
 */
export default {
  title: 'Components / Blocks / PageFilter',
  component: blockPageFilter,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    placeholder: { control: 'text' },
  },
  args: {
    title: 'Товары',
  },
} satisfies Meta<typeof blockPageFilter>;

export const PageFilter: StoryFn<typeof blockPageFilter> = (args) => ({
  components: { blockPageFilter },
  setup() {
    return { args };
  },
  template: '<blockPageFilter v-bind="args" />',
});
