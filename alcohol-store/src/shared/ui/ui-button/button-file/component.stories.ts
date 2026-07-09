import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonFile from './component.vue';

export default {
  title: 'UI / Button / ButtonFile',
  component: ButtonFile,
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: { type: 'text' },
      description: 'File name',
    },
    size: {
      control: { type: 'text' },
      description: 'File size',
    },
  },
  args: {
    name: 'fileName',
    size: '1 МБ',
  },
} satisfies Meta<typeof ButtonFile>;

const Template: StoryFn<typeof ButtonFile> = (args) => ({
  components: { ButtonFile },
  setup() {
    return { args };
  },
  template: '<ButtonFile v-bind="args" />',
});

export const Default = Template.bind({});
Default.args = { name: 'fileName', size: '1 МБ' };

export const File = Template.bind({});
File.args = { name: 'fileName', size: '1 МБ' };
