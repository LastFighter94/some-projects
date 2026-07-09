import type { Meta, StoryFn } from '@storybook/vue3';
import UiChip from './component.vue';

/**
 * import { UiChip } from '@/shared/ui/chip';
 */
export default {
  title: 'Shared / Ui / Chip',
  component: UiChip,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
  },
  args: {
    label: 'Text',
  },
} satisfies Meta<typeof UiChip>;

export const Default: StoryFn<typeof UiChip> = (args) => ({
  components: { UiChip },
  setup() {
    return {
      args,
    };
  },
  template: '<UiChip v-bind="args" />',
});
