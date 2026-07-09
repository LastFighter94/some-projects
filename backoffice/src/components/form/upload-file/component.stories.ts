import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { formUploadFile } from '@/components/form/upload-file/index.ts';
import { FormUploadFileViews } from '@/components/form/upload-file/model.ts';

/**
 * import { formUploadFile } from '@/components/form/upload-file';
 */
export default {
  title: 'Components / Form / UploadFile',
  component: formUploadFile,
  tags: ['autodocs'],
  argTypes: {
    view: { control: 'select', options: Object.values(FormUploadFileViews) },
  },
  args: {
  },
} satisfies Meta<typeof formUploadFile>;

export const UploadFile: StoryFn<typeof formUploadFile> = (args) => ({
  components: { formUploadFile },
  setup() {
    const value = ref('');

    return { args, value };
  },
  template: `<div>
  <formUploadFile v-bind="args" v-model:value="value" />
  </div>`,
});

export const ViewSecondary: StoryFn<typeof formUploadFile> = (args) => ({
  components: { formUploadFile },
  setup() {
    const value = ref('');

    return { args, value, FormUploadFileViews };
  },
  template: `<div>
  <formUploadFile
    v-bind="args"
    v-model:value="value"
    :view="FormUploadFileViews.secondary"
    label="Загрузить файл"
    tooltip-text="123"
  />
  </div>`,
});
