import type { Meta, StoryFn } from '@storybook/vue3';
import UiProfileBuy from './component.vue';

export default {
  title: 'UI / Other / UiProfileBuy',
  component: UiProfileBuy,
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof UiProfileBuy>;

const Template: StoryFn<typeof UiProfileBuy> = (args) => ({
  components: { UiProfileBuy },
  setup() {
    return {
      args,
    };
  },
  template: '<UiProfileBuy v-bind="args" />',
});

export const Default = Template;

export const UiProfileBuyTest = Template.bind({});
UiProfileBuyTest.args = {};
