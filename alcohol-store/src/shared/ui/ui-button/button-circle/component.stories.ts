import type { Meta, StoryFn } from '@storybook/vue3';
import BtnCircle from './component.vue';
import { BtnCircleSizes, RotateDegrees } from './model.ts';
import { SvgIcons } from '~/shared/ui/svg/model.ts';

export default {
  title: 'UI / Button / ButtonCircle',
  component: BtnCircle,
  tags: ['autodocs'],
  argTypes: {
    btnSize: { control: 'select', options: Object.values(BtnCircleSizes) },
    rotateDegree: { control: 'select', options: Object.values(RotateDegrees) },
    icon: {
      control: 'select',
      options: Object.keys(SvgIcons),
      description: 'add svg icon',
    },
  },
  args: {
    btnSize: BtnCircleSizes.Usual,
    icon: 'arrowRight',
  },
} satisfies Meta<typeof BtnCircle>;

const Template: StoryFn<typeof BtnCircle> = (args) => ({
  components: { BtnCircle },
  setup() {
    return {
      args,
    };
  },
  template: '<BtnCircle v-bind="args" />',
});

export const Default = Template;

export const BtnCircleTest = Template.bind({});
BtnCircleTest.args = {
  rotateDegree: RotateDegrees.Deg45,
};

export const BtnCircleTestTwo = Template.bind({});
BtnCircleTestTwo.args = {
  btnSize: BtnCircleSizes.Small,
};
