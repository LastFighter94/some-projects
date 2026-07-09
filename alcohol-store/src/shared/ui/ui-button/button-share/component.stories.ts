import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonShare from './component.vue';

export default {
  title: 'UI / Button / ButtonShare',
  component: ButtonShare,
  tags: ['autodocs'],
  argTypes: {
    withIcon: {
      control: { type: 'boolean' },
      description: 'Is filter active',
    },
  },
  args: {
    withIcon: false,
  },
} satisfies Meta<typeof ButtonShare>;

const Template: StoryFn<typeof ButtonShare> = (args) => ({
  components: { ButtonShare },
  setup() {
    return {
      args,
    };
  },
  template: '<ButtonShare v-bind="args" />',
});

export const Default = Template;

export const ShaerBtnTest = Template.bind({});
ShaerBtnTest.args = {
  withIcon: true,
};
