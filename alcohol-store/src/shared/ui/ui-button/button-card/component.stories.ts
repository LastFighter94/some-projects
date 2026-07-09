import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonCard from './component.vue';
import { CardTypes } from './model.ts';

export default {
  title: 'UI / Button / ButtonCard',
  component: ButtonCard,
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'text',
    },
    cardType: { control: 'select', options: Object.values(CardTypes) },
  },
  args: {
    name: 'Button',
    cardType: CardTypes.Usual,
  },
} satisfies Meta<typeof ButtonCard>;

const Template: StoryFn<typeof ButtonCard> = (args) => ({
  components: { ButtonCard },
  setup() {
    return {
      args,
    };
  },
  template: '<ButtonCard v-bind="args" />',
});

export const Default = Template;

export const ButtonCardUsual = Template.bind({});
ButtonCardUsual.args = {
  name: 'Все категории',
};

export const ButtonCardSmall = Template.bind({});
ButtonCardSmall.args = {
  name: '+3',
  cardType: CardTypes.Small,
};
