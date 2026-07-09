import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { formTextarea } from '@/components/form/textarea/index.ts';
import { FormTextareaViews } from '@/components/form/textarea/model.ts';

/**
 * import { formTextarea } from '@/components/form/textarea';
 */
export default {
  title: 'Components / Form / Textarea',
  component: formTextarea,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    errorMessage: { control: 'text' },
    disabled: { control: 'boolean' },
    rows: { control: 'number' },
    view: { control: 'select', options: Object.values(FormTextareaViews) },
    maxHeight: { control: 'number' },
  },
  args: {
    label: 'Label',
    placeholder: 'Enter text...',
    rows: 2,
    view: FormTextareaViews.primary,
  },
} satisfies Meta<typeof formTextarea>;

export const Textarea: StoryFn<typeof formTextarea> = (args) => ({
  components: { formTextarea },
  setup() {
    const value = ref('');

    return { args, value };
  },
  template: `<div>
  <formTextarea v-bind="args" v-model:value="value" />
  </div>`,
});
