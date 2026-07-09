import type { Meta, StoryFn } from '@storybook/vue3';
import UiAccordion from './component.vue';

export default {
  title: 'Shared / Ui / Accordion',
  component: UiAccordion,
  tags: ['autodocs'],
} satisfies Meta<typeof UiAccordion>;

export const Default: StoryFn<typeof UiAccordion> = (args) => ({
  components: { UiAccordion },
  setup() {
    return {
      args,
    };
  },
  template: '<UiAccordion v-bind="args" />',
});
