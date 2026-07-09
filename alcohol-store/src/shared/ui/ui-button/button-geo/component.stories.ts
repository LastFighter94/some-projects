import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonGeo from './component.vue';

export default {
  title: 'UI / Button / ButtonGeo',
  component: ButtonGeo,
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof ButtonGeo>;

const Template: StoryFn<typeof ButtonGeo> = (args) => ({
  components: { ButtonGeo },
  setup() {
    return {
      args,
    };
  },
  template: '<ButtonGeo v-bind="args" />',
});

export const Default = Template;

export const ButtonGeoTest = Template.bind({});
ButtonGeoTest.args = {};
