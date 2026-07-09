import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonOval from './component.vue';
import { RotateDegrees } from './model.ts';
import { SvgIcons } from '~/shared/ui/svg/model.ts';

export default {
  title: 'UI / Button / ButtonOval',
  component: ButtonOval,
  tags: ['autodocs'],
  argTypes: {
    rotateDegree: { control: 'select', options: Object.values(RotateDegrees) },
    icon: {
      control: 'select',
      options: Object.keys(SvgIcons),
      description: 'add svg icon',
    },
  },
  args: {
    icon: 'arrowRight',
  },
} satisfies Meta<typeof ButtonOval>;

const Template: StoryFn<typeof ButtonOval> = (args) => ({
  components: { ButtonOval },
  setup() {
    return {
      args,
    };
  },
  template: '<ButtonOval v-bind="args" />',
});

export const Default = Template;

export const ButtonOvalTest = Template.bind({});
ButtonOvalTest.args = {
  rotateDegree: RotateDegrees.Deg45,
};
