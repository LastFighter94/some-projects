import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonFilesAdd from './component.vue';
import type {
  FileType,
  ImgFormat,
  DocFormat,
} from '~/shared/ui/ui-button/button-files-add/model.ts';

const FILE_TYPES: FileType[] = ['img', 'doc'];
const IMG_FORMATS: ImgFormat[] = ['jpg', 'png', 'svg'];
const DOC_FORMATS: DocFormat[] = ['doc', 'pdf', 'xls'];

export default {
  title: 'UI / Button / ButtonFilesAdd',
  component: ButtonFilesAdd,
  tags: ['autodocs'],
  argTypes: {
    fileType: {
      control: { type: 'select' },
      options: FILE_TYPES,
      description: 'File type: image or document',
    },
    allowedFormats: {
      control: { type: 'multi-select' },
      options: [...IMG_FORMATS, ...DOC_FORMATS],
      description: 'Allowed file formats based on fileType',
    },
    multiple: {
      control: { type: 'number', min: 1 },
      description: 'Maximum number of files selectable',
    },
  },
  args: {
    fileType: 'img',
    allowedFormats: ['jpg', 'png'],
    multiple: 1,
  },
} satisfies Meta<typeof ButtonFilesAdd>;

const Template: StoryFn<typeof ButtonFilesAdd> = (args) => ({
  components: { ButtonFilesAdd },
  setup() {
    return { args };
  },
  template: '<ButtonFilesAdd v-bind="args" />',
});

export const Default = Template.bind({});
Default.args = {
  fileType: 'img',
  allowedFormats: ['png', 'svg'],
  multiple: 2,
};

export const DocFiles = Template.bind({});
DocFiles.args = {
  fileType: 'doc',
  allowedFormats: ['pdf', 'xls'],
  multiple: 3,
};
