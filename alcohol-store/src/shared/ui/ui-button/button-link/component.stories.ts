import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonLink from './component.vue';
import { IconPositions, RotateDegrees, TextSizes } from './model.ts';
import { SvgIcons } from '~/shared/ui/svg/model.ts';

export default {
  title: 'UI / Button / ButtonLink',
  component: ButtonLink,
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'text',
    },
    iconPosition: { control: 'select', options: Object.values(IconPositions) },
    textSize: { control: 'select', options: Object.values(TextSizes) },
    rotateDegree: { control: 'select', options: Object.values(RotateDegrees) },
    icon: {
      control: 'select',
      options: Object.keys(SvgIcons),
      description: 'add svg icon',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Disable the button',
    },
  },
  args: {
    name: 'Link text',
    iconPosition: IconPositions.Right,
    textSize: TextSizes.Usual,
    icon: 'arrowRight',
  },
} satisfies Meta<typeof ButtonLink>;

const Template: StoryFn<typeof ButtonLink> = (args) => ({
  components: { ButtonLink },
  setup() {
    return {
      args,
    };
  },
  template: '<ButtonLink v-bind="args" />',
});

export const Default = Template;

export const ButtonLinkTest = Template.bind({});
ButtonLinkTest.args = {
  name: 'Link text',
};

export const ButtonLinkTestTwo = Template.bind({});
ButtonLinkTestTwo.args = {
  name: 'Link text',
  iconPosition: IconPositions.Left,
};
