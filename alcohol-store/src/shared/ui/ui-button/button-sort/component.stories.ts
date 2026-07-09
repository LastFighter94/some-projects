import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonSort from './component.vue';

export default {
  title: 'UI / Button / ButtonSort',
  component: ButtonSort,
  tags: ['autodocs'],
  argTypes: {
    isActive: {
      control: 'boolean',
      description: 'выбрана сортировка или нет',
    },
  },
  args: {
    isActive: false,
  },
} satisfies Meta<typeof ButtonSort>;

const Template: StoryFn<typeof ButtonSort> = (args) => ({
  components: { ButtonSort },
  setup() {
    return {
      args,
    };
  },
  template: '<ButtonSort v-bind="args" />',
});

export const Default = Template;

export const ButtonSortTest = Template.bind({});
ButtonSortTest.args = {
  isActive: false,
};
