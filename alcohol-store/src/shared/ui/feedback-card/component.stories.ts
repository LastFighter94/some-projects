import type { Meta, StoryFn } from '@storybook/vue3';
import FeedbackCard from './component.vue';

/**
 * import { FeedbackCard } from '@/shared/ui/chip';
 */
export default {
  title: 'Shared / Ui / FeedbackCard',
  component: FeedbackCard,
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof FeedbackCard>;

export const Default: StoryFn<typeof FeedbackCard> = (args) => ({
  components: { FeedbackCard },
  setup() {
    return {
      args,
    };
  },
  template: '<FeedbackCard v-bind="args" />',
});
