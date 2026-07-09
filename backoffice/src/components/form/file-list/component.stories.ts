import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { formFileList } from '@/components/form/file-list';

/**
 * import { formFileList } from '@/components/form/file-list';
 */
export default {
  title: 'Components / Form / FileList',
  component: formFileList,
  tags: ['autodocs'],
  argTypes: {
  },
  args: {
    label: 'Загрузка файлов',
  },
} satisfies Meta<typeof formFileList>;

export const FileList: StoryFn<typeof formFileList> = (args) => ({
  components: { formFileList },
  setup() {
    const value = ref<File[]>([]);

    return { args, value };
  },
  template: `
  <div>
    <formFileList v-bind="args" v-model:value="value" />
  </div>`,
});
