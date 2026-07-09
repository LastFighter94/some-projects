import type { Meta, StoryFn } from '@storybook/vue3';
import { FormError } from '@/shared/ui/form/error/index.ts';

/**
 * import { FormError } from '@/shared/ui/form/error';
 */
export default {
  title: 'Shared / Form / Error',
  component: FormError,
  tags: ['autodocs'],
  argTypes: {
    text: { control: 'text' },
  },
  args: {
    text: 'Сообщение об ошибке',
  },
} satisfies Meta<typeof FormError>;

export const Error: StoryFn<typeof FormError> = (args) => ({
  components: { FormError },
  setup() {
    return { args };
  },
  template: '<FormError v-bind="args" />',
});
