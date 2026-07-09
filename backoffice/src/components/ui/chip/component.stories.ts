import type { Meta, StoryFn } from '@storybook/vue3';
import { uiChip } from '@/components/ui/chip/index.ts';
import { UiChipSizes } from '@/components/ui/chip/model.ts';

/**
 * import { uiChip } from '@/components/ui/chip';
 */
export default {
  title: 'Components / Ui / Chip',
  component: uiChip,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: Object.values(UiChipSizes) },
    label: { control: 'text' },
  },
  args: { // default value
    label: 'Опубликован',
  },
} satisfies Meta<typeof uiChip>;

export const Chip: StoryFn<typeof uiChip> = (args) => ({
  components: { uiChip },
  setup() {
    return {
      args,
    };
  },
  template: '<uiChip v-bind="args" />',
});
