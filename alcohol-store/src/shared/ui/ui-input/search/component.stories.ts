import type { Meta, StoryFn } from '@storybook/vue3';
import { UiSearch } from '~/shared/ui/ui-input/search/index.ts';

const meta: Meta = {
  title: 'UI / Input / UiSearch',
  component: UiSearch,
  tags: ['autodocs'],
  argTypes: {},
  args: {},
};

export default meta;

const Template: StoryFn<typeof UiSearch> = (args) => ({
  components: { UiSearch },
  setup() {
    return {
      args,
    };
  },
  template: '<UiSearch v-bind="args" />',
});

export const InputTest = Template.bind({});
InputTest.args = {};
