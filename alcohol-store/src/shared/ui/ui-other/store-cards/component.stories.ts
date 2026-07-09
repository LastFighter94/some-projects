import type { Meta, StoryFn } from '@storybook/vue3';
import UiStoreCards from './component.vue';

export default {
  title: 'UI / Other / UiStoreCards',
  component: UiStoreCards,
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof UiStoreCards>;

const Template: StoryFn<typeof UiStoreCards> = (args) => ({
  components: { UiStoreCards },
  setup() {
    return {
      args,
    };
  },
  template: '<UiStoreCards v-bind="args" />',
});

export const Default = Template;

export const UiStoreCardsTest = Template.bind({});
UiStoreCardsTest.args = {};
