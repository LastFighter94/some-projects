import type { Meta, StoryFn } from '@storybook/vue3';
import UiAddressCard from './component.vue';

export default {
  title: 'UI / Other / UiAddressCard',
  component: UiAddressCard,
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof UiAddressCard>;

const Template: StoryFn<typeof UiAddressCard> = (args) => ({
  components: { UiAddressCard },
  setup() {
    return {
      args,
    };
  },
  template: '<UiAddressCard v-bind="args" />',
});

export const Default = Template;

export const UiAddressCardTest = Template.bind({});
UiAddressCardTest.args = {};
