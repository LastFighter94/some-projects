import type { Meta, StoryFn } from '@storybook/vue3';
import { UiPhoneCodeSquare } from '~/shared/ui/ui-input/phone-code-square/index.ts';

const meta: Meta = {
  title: 'UI / Input / UiPhoneCodeSquare',
  component: UiPhoneCodeSquare,
  tags: ['autodocs'],
  argTypes: {},
  args: {},
};

export default meta;

const Template: StoryFn<typeof UiPhoneCodeSquare> = (args) => ({
  components: { UiPhoneCodeSquare },
  setup() {
    return {
      args,
    };
  },
  template: '<UiPhoneCodeSquare v-bind="args" />',
});

export const InputTest = Template.bind({});
InputTest.args = {};
