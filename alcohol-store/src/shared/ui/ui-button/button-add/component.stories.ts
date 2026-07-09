import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonAdd from './component.vue';

export default {
  title: 'UI / Button / ButtonAdd',
  component: ButtonAdd,
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof ButtonAdd>;

const Template: StoryFn<typeof ButtonAdd> = (args) => ({
  components: { ButtonAdd },
  setup() {
    return {
      args,
    };
  },
  template: '<ButtonAdd v-bind="args" />',
});

export const Default = Template;

export const ButtonAddTest = Template.bind({});
ButtonAddTest.args = {};
