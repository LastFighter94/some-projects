import type { Meta, StoryFn } from '@storybook/vue3';
import { formEditor } from '@/components/form/editor/index';

/**
 * import { formEditor } from '@/components/form/editor/index';
 */
export default {
  title: 'Components / Form / Editor',
  component: formEditor,
  tags: ['autodocs'],
  // argTypes: {
  //   text: { control: 'text' },
  // },
  // args: {
  //   text: 'Сообщение об ошибке',
  // },
} satisfies Meta<typeof formEditor>;

export const Editor: StoryFn<typeof formEditor> = (args) => ({
  components: { formEditor },
  setup() {
    return { args };
  },
  template: '<formEditor v-bind="args" />',
});
