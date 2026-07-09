import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonReaction from './component.vue';
import { ButtonReactionTypes } from '~/shared/ui/ui-button/button-reaction/model.ts';

export default {
  title: 'UI / Button / ButtonReaction',
  component: ButtonReaction,
  tags: ['autodocs'],
  argTypes: {
    count: { control: { type: 'number' } },
    reactionSvg: {
      control: 'select',
      options: Object.values(ButtonReactionTypes),
    },
    selected: {
      control: { type: 'boolean' },
      description: 'Selected state of button',
    },
  },
  args: {
    count: 1,
    reactionSvg: ButtonReactionTypes.Like,
  },
} satisfies Meta<typeof ButtonReaction>;

const Template: StoryFn<typeof ButtonReaction> = (args) => ({
  components: { ButtonReaction },
  setup() {
    return {
      args,
    };
  },
  template: '<ButtonReaction v-bind="args" />',
});

export const Default = Template;

export const ButtonReactionTest = Template.bind({});
ButtonReactionTest.args = {
  count: 1,
};
