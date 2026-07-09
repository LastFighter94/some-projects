import type { Meta, StoryFn } from '@storybook/vue3';
import UiSkeleton from './component.vue';

export default {
  title: 'Shared / Ui / Skeleton',
  component: UiSkeleton,
  tags: ['autodocs'],
} satisfies Meta<typeof UiSkeleton>;

export const Default: StoryFn<typeof UiSkeleton> = (args) => ({
  components: { UiSkeleton },
  setup() {
    return {
      args,
    };
  },
  template: '<UiSkeleton v-bind="args" />',
});
