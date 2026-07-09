import type { Meta, StoryFn } from '@storybook/vue3';
import { formLabel } from '@/components/form/label/index.ts';

/**
 * import { formLabel } from '@/components/form/label';
 */
export default {
  title: 'Components / Form / Label',
  component: formLabel,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
  },
  args: {
    label: 'Label',
  },
} satisfies Meta<typeof formLabel>;

export const Label: StoryFn<typeof formLabel> = (args) => ({
  components: { formLabel },
  setup() {
    return { args };
  },
  template: '<formLabel v-bind="args" />',
});
