import { ref } from 'vue';
import type { Meta, StoryFn } from '@storybook/vue3';
import { FormRadio } from '~/shared/ui/ui-form/radio/index.ts';

/**
 * import { FormRadio } from '@/components/form/radio';
 */
export default {
  title: 'UI / Form / Radio',
  component: FormRadio,
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'boolean' },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    // default value
    label: 'Label',
    value: false,
    disabled: false,
  },
} satisfies Meta<typeof FormRadio>;

export const Radio: StoryFn<typeof FormRadio> = (args) => ({
  components: { FormRadio },
  setup() {
    const value = ref(false);

    return {
      value,
      args,
    };
  },
  template: '<FormRadio v-bind="args" v-model:value="value" />',
});

export const RadioGroup: StoryFn<typeof FormRadio> = (args) => ({
  components: { FormRadio },
  setup() {
    const value = ref('');

    return {
      value,
      args,
    };
  },
  template: `<div>
    Selected radio: {{ value }} <br/><br/>
    <FormRadio label="Radio 1" v-model:value="value" model-value="radio1" />
    <br/>
    <FormRadio label="Radio 2" v-model:value="value" model-value="radio2" />
    <br/>
    <FormRadio label="Radio 3" v-model:value="value" model-value="radio3" />
    <br/>
    <FormRadio label="Radio 4 - disabled" v-model:value="value" model-value="radio4" disabled />
    <br/>
    <FormRadio label="Radio 5 - required field" v-model:value="value" model-value="radio5" requiredField />
  </div>`,
});
