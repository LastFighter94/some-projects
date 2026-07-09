import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonSquare from './component.vue';
import { SvgIcons } from '~/shared/ui/svg/model.ts';

export default {
  title: 'UI / Button / ButtonSquare',
  component: ButtonSquare,
  tags: ['autodocs'],
  argTypes: {
    icon: {
      control: 'select',
      options: Object.keys(SvgIcons),
      description: 'add svg icon',
    },
  },
  args: {},
} satisfies Meta<typeof ButtonSquare>;

const Template: StoryFn<typeof ButtonSquare> = (args) => ({
  components: { ButtonSquare },
  setup() {
    return {
      args,
    };
  },
  template: '<ButtonSquare v-bind="args" />',
});

export const Default = Template;

export const ButtonSquareTest = Template.bind({});
ButtonSquareTest.args = {
  icon: 'svgPlus',
};
