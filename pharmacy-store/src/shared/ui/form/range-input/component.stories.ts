import type { Meta } from '@storybook/vue3';

import { StoryFn } from '@storybook/vue3';
import { FormInputRange } from '@/shared/ui/form/range-input/index.ts';

const meta = {
  title: 'Shared / Form / InputRange',
  component: FormInputRange,
  tags: ['autodocs'],
} satisfies Meta<typeof FormInputRange>;

export default meta;

export const Default: StoryFn<typeof FormInputRange> = (args) => ({
  components: { FormInputRange },
  setup() {
    return {
      args,
    };
  },
  template: '<FormInputRange v-bind="args" />',
});
