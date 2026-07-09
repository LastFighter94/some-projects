import type { Meta, StoryFn } from '@storybook/vue3';
import UiButton from './component.vue';

export default {
  title: 'Shared / Ui / Button',
  component: UiButton,
  tags: ['autodocs'],
} satisfies Meta<typeof UiButton>;

export const Default: StoryFn<typeof UiButton> = (args) => ({
  components: { UiButton },
  setup() {
    return {
      args,
    };
  },
  template: '<UiButton v-bind="args" />',
});
