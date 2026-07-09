import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonReviews from './component.vue';

export default {
  title: 'UI / Button / ButtonReviews',
  component: ButtonReviews,
  tags: ['autodocs'],
  argTypes: {
    withIcon: {
      control: { type: 'boolean' },
      description: 'Disable the button',
    },
  },
  args: {},
} satisfies Meta<typeof ButtonReviews>;

const Template: StoryFn<typeof ButtonReviews> = (args) => ({
  components: { ButtonReviews },
  setup() {
    return {
      args,
    };
  },
  template: '<ButtonReviews v-bind="args" />',
});

export const Default = Template;

export const ButtonReviewsTest = Template.bind({});
ButtonReviewsTest.args = {
  withIcon: true,
};
