import type { Meta, StoryFn } from '@storybook/vue3';
import { formError } from '@/components/form/error/index.ts';

/**
 * import { formError } from '@/components/form/error';
 */
export default {
  title: 'Components / Form / Error',
  component: formError,
  tags: ['autodocs'],
  argTypes: {
    text: { control: 'text' },
  },
  args: {
    text: 'Сообщение об ошибке',
  },
} satisfies Meta<typeof formError>;

export const Error: StoryFn<typeof formError> = (args) => ({
  components: { formError },
  setup() {
    return { args };
  },
  template: '<formError v-bind="args" />',
});
