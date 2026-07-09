import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonMenu from './component.vue';

export default {
  title: 'UI / Button / ButtonMenu',
  component: ButtonMenu,
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof ButtonMenu>;

const Template: StoryFn<typeof ButtonMenu> = (args) => ({
  components: { ButtonMenu },
  setup() {
    return {
      args,
    };
  },
  template: '<ButtonMenu v-bind="args" />',
});

export const Default = Template;

export const ButtonMenuTest = Template.bind({});
ButtonMenuTest.args = {};
