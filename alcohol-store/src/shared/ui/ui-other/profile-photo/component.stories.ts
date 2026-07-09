import type { Meta, StoryFn } from '@storybook/vue3';
import UiProfilePhoto from './component.vue';

export default {
  title: 'UI / Other / UiProfilePhoto',
  component: UiProfilePhoto,
  tags: ['autodocs'],
  argTypes: {},
  args: {},
} satisfies Meta<typeof UiProfilePhoto>;

const Template: StoryFn<typeof UiProfilePhoto> = (args) => ({
  components: { UiProfilePhoto },
  setup() {
    return {
      args,
    };
  },
  template: '<UiProfilePhoto v-bind="args" />',
});

export const Default = Template;

export const UiProfilePhotoTest = Template.bind({});
UiProfilePhotoTest.args = {};
