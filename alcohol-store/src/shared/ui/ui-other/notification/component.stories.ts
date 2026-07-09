import type { Meta, StoryFn } from '@storybook/vue3';
import UiNotification from './component.vue';

export default {
  title: 'UI / Other / UiNotification',
  component: UiNotification,
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof UiNotification>;

const Template: StoryFn<typeof UiNotification> = (args) => ({
  components: { UiNotification },
  setup() {
    return {
      args,
    };
  },
  template: '<UiNotification v-bind="args" />',
});

export const Default = Template;

export const UiNotificationTest = Template.bind({});
UiNotificationTest.args = {};
