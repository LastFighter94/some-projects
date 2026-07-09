import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonUpload from './component.vue';
import {
  ButtonUploadSizes,
  ButtonUploadSvgByState,
} from '~/shared/ui/ui-button/button-upload/model.ts';

export default {
  title: 'UI / Button / ButtonUpload',
  component: ButtonUpload,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: Object.values(ButtonUploadSizes) },
    uploadState: {
      control: 'select',
      options: Object.values(ButtonUploadSvgByState),
      description: 'add svg icon',
    },
  },
  args: {},
} satisfies Meta<typeof ButtonUpload>;

const Template: StoryFn<typeof ButtonUpload> = (args) => ({
  components: { ButtonUpload },
  setup() {
    return {
      args,
    };
  },
  template: '<ButtonUpload v-bind="args" />',
});

export const Default = Template;

export const ButtonUploadTest = Template.bind({});
ButtonUploadTest.args = {
  uploadState: ButtonUploadSvgByState.Upload,
};
