import type { Meta, StoryFn } from '@storybook/vue3';
import ModalDialogDropdown from './component.vue';

export default {
  title: 'Shared / Ui / ModalDialogDropdown',
  component: ModalDialogDropdown as any,
  tags: ['autodocs'],
} satisfies Meta<typeof ModalDialogDropdown>;

export const Default: StoryFn<typeof ModalDialogDropdown> = (args) => ({
  components: { ModalDialogDropdown },
  setup() {
    return {
      args,
    };
  },
  template: '<ModalDialogDropdown v-bind="args" />',
});
