import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonFilter from './component.vue';

export default {
  title: 'UI / Button / ButtonFilter',
  component: ButtonFilter,
  tags: ['autodocs'],
  argTypes: {
    isActive: {
      control: { type: 'boolean' },
      description: 'Is filter active',
    },
  },
  args: {
    isActive: false,
  },
} satisfies Meta<typeof ButtonFilter>;

const Template: StoryFn<typeof ButtonFilter> = (args) => ({
  components: { ButtonFilter },
  setup() {
    return {
      args,
    };
  },
  template: '<ButtonFilter v-bind="args" />',
});

export const Default = Template;

export const FilterBtnTest = Template.bind({});
FilterBtnTest.args = {
  isActive: true,
};
