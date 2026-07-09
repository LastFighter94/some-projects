import type { Meta, StoryFn } from '@storybook/vue3';
import UiSection from './component.vue';

export default {
  title: 'UI / Other / UiSection',
  component: UiSection,
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof UiSection>;

const Template: StoryFn<typeof UiSection> = (args) => ({
  components: { UiSection },
  setup() {
    return {
      args,
    };
  },
  template: '<UiSection v-bind="args" />',
});

export const Default = Template;

export const UiSectionTest = Template.bind({});
UiSectionTest.args = {};
