import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { FormCheckbox } from '~/shared/ui/ui-form/checkbox/index.ts';
import { FormCheckboxSizes } from '~/shared/ui/ui-form/checkbox/model.ts';

/**
 * import { FormCheckbox } from '@/components/form/checkbox';
 */
export default {
  title: 'UI / Form / Checkbox',
  component: FormCheckbox,
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'boolean' },
    label: { control: 'text' },
    size: { control: 'select', options: Object.values(FormCheckboxSizes) },
  },
  args: {
    // default value
    label: 'Label',
    value: false,
  },
} satisfies Meta<typeof FormCheckbox>;

export const Checkbox: StoryFn<typeof FormCheckbox> = (args) => ({
  components: { FormCheckbox },
  setup() {
    const val = ref(false);
    return {
      args,
      val,
    };
  },
  template: '<FormCheckbox v-bind="args" v-model:value="val" />',
});
