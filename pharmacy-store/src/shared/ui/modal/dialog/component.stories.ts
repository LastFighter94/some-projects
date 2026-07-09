import type { Meta, StoryFn } from '@storybook/vue3';
import ModalDialog from './component.vue';

export default {
  title: 'Shared / Modal / ModalDialog',
  component: ModalDialog,
  tags: ['autodocs'],
} satisfies Meta<typeof ModalDialog>;

export const Default: StoryFn<typeof ModalDialog> = (args) => ({
  components: { ModalDialog },
  setup() {
    return {
      args,
    };
  },
  template: '<ModalDialog v-bind="args" />',
});
