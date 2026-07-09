import type { Meta, StoryFn } from '@storybook/vue3';
import { UiTextarea } from '~/shared/ui/ui-input/textarea/index.ts';

const meta: Meta = {
  title: 'UI / Input / UiTextarea',
  component: UiTextarea,
  tags: ['autodocs'],
  argTypes: {},
  args: {},
};

export default meta;

const Template: StoryFn<typeof UiTextarea> = (args) => ({
  components: { UiTextarea },
  setup() {
    return {
      args,
    };
  },
  template: '<UiTextarea v-bind="args" />',
});

export const InputTest = Template.bind({});
InputTest.args = {};
