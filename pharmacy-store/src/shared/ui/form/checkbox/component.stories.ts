import type { Meta } from '@storybook/vue3';

import { StoryFn } from '@storybook/vue3';
import { FormCheckbox } from '@/shared/ui/form/checkbox/index.ts';

const meta = {
  title: 'Shared / Form / Checkbox',
  component: FormCheckbox,
  tags: ['autodocs'],
  args: {
    label: 'My Checkbox Label',
  },
} satisfies Meta<typeof FormCheckbox>;

export default meta;

export const Default: StoryFn<typeof FormCheckbox> = (args) => ({
  components: { FormCheckbox },
  setup() {
    return {
      args,
    };
  },
  template: '<FormCheckbox v-bind="args" />',
});
