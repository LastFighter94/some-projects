import { ref } from 'vue';
import type { Meta, StoryFn } from '@storybook/vue3';
import { formRadio } from '@/components/form/radio/index.ts';

/**
 * import { formRadio } from '@/components/form/radio';
 */
export default {
  title: 'Components / Form / Radio',
  component: formRadio,
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'boolean' },
    label: { control: 'text' },
  },
  args: { // default value
    label: 'Label',
    value: false,
  },
} satisfies Meta<typeof formRadio>;

export const Radio: StoryFn<typeof formRadio> = (args) => ({
  components: { formRadio },
  setup() {
    const value = ref(false);

    return {
      value,
      args,
    };
  },
  template: '<formRadio v-bind="args" v-model:value="value" />',
});

export const RadioGroup: StoryFn<typeof formRadio> = (args) => ({
  components: { formRadio },
  setup() {
    const value = ref('');

    return {
      value,
      args,
    };
  },
  template: `<div>
    Selected radio: {{ value }} <br/><br/>
    <formRadio label="Radio 1" v-model:value="value" model-value="radio1" />
    <br/>
    <formRadio label="Radio 2" v-model:value="value" model-value="radio2" />
    <br/>
    <formRadio label="Radio 3" v-model:value="value" model-value="radio3" />
  </div>`,
});
