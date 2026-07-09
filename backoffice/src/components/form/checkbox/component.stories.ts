import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { formCheckbox } from '@/components/form/checkbox/index.ts';
import { FormCheckboxSizes } from '@/components/form/checkbox/model.ts';

/**
 * import { formCheckbox } from '@/components/form/checkbox';
 */
export default {
  title: 'Components / Form / Checkbox',
  component: formCheckbox,
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'boolean' },
    label: { control: 'text' },
    size: { control: 'select', options: Object.values(FormCheckboxSizes) },
  },
  args: { // default value
    label: 'Label',
    value: false,
  },
} satisfies Meta<typeof formCheckbox>;

export const Checkbox: StoryFn<typeof formCheckbox> = (args) => ({
  components: { formCheckbox },
  setup() {
    const val = ref(false);
    return {
      args,
      val,
    };
  },
  template: '<formCheckbox v-bind="args" v-model:value="val" />',
});
