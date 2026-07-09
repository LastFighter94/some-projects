import type { Meta, StoryFn } from '@storybook/vue3';
import { UiCopyInput } from '~/shared/ui/ui-input/copy-input/index.ts';

const meta: Meta = {
  title: 'UI / Input / UiCopyInput',
  component: UiCopyInput,
  tags: ['autodocs'],
  argTypes: {},
  args: {},
};

export default meta;

const Template: StoryFn<typeof UiCopyInput> = (args) => ({
  components: { UiCopyInput },
  setup() {
    return {
      args,
    };
  },
  template: '<UiCopyInput v-bind="args" />',
});

export const InputTest = Template.bind({});
InputTest.args = {};
