import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonOnMap from './component.vue';

export default {
  title: 'UI / Button / ButtonOnMap',
  component: ButtonOnMap,
  tags: ['autodocs'],
  argTypes: {
    active: {
      control: { type: 'boolean' },
      description: 'Disable the button',
    },
    to: {
      control: 'text',
    },
    name: {
      control: 'text',
    },
  },
  args: {},
} satisfies Meta<typeof ButtonOnMap>;

const Template: StoryFn<typeof ButtonOnMap> = (args) => ({
  components: { ButtonOnMap },
  setup() {
    return {
      args,
    };
  },
  template: '<ButtonOnMap v-bind="args" />',
});

export const Default = Template;

export const ButtonOnMapTest = Template.bind({});
ButtonOnMapTest.args = {
  active: true,
};
