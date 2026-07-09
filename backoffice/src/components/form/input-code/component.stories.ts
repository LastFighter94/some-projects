import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { formInputCode } from '@/components/form/input-code';

/**
 * import { formInputCode } from '@/components/form/input-code';
 */
export default {
  title: 'Components / Form / InputCode',
  component: formInputCode,
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'text' },
  },
} satisfies Meta<typeof formInputCode>;

export const InputCode: StoryFn<typeof formInputCode> = (args) => ({
  components: { formInputCode },
  setup() {
    const value = ref('');

    return {
      args,
      value,
    };
  },
  template: '<formInputCode v-bind="args" v-model:value="value"/>',
});
