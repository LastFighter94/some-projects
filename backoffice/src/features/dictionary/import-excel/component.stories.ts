import { ref } from 'vue';
import type { Meta, StoryFn } from '@storybook/vue3';
import { featureImportExcel } from '@/features/dictionary/import-excel';
import { formButton } from '@/components/form/button';

/**
 * import { featureImportExcel } from '@/features/dictionary/import-excel';
 */
export default {
  title: 'Features / Dictionary / ImportExcel',
  component: featureImportExcel,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof featureImportExcel>;

export const ImportExcel: StoryFn<typeof featureImportExcel> = (args) => ({
  components: { featureImportExcel, formButton },
  setup() {
    const visible = ref(false);
    return { args, visible };
  },
  template: `<div>
  <formButton @click="visible = true">Import Excel</formButton>
  <featureImportExcel v-if="visible" v-bind="args" v-model:visible="visible" />
  </div>`,
});
