import { ref } from 'vue';
import type { Meta, StoryFn } from '@storybook/vue3';
import { formSwitcher } from '@/components/form/switcher/index.ts';

/**
 * import { formSwitcher } from '@/components/form/switcher';
 */
export default {
  title: 'Components / Form / Switcher',
  component: formSwitcher,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
  },
  args: { // default value
    label: 'Label',
  },
} satisfies Meta<typeof formSwitcher>;

export const Switcher: StoryFn<typeof formSwitcher> = (args) => ({
  components: { formSwitcher },
  setup() {
    const value = ref(false);

    return {
      value,
      args,
    };
  },
  template: '<formSwitcher v-bind="args" v-model:value="value" />',
});
