import { ref } from 'vue';
import type { Meta, StoryFn } from '@storybook/vue3';
import { formSelect } from '@/components/form/select/index.ts';
import type { FormSelectOption } from '@/components/form/select/model.ts';
import { FormSelectSizes } from '@/components/form/select/model.ts';

const selectOptions: Array<FormSelectOption> = [
  { label: 'User 1', value: '1' },
  { label: 'User 2', value: '2' },
  { label: 'User 3', value: '3' },
];

/**
 * import { formSelect } from '@/components/form/select';
 */
export default {
  title: 'Components / Form / Select',
  component: formSelect,
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'text' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    options: { control: 'select', options: [] },
    size: { control: 'select', options: Object.values(FormSelectSizes) },
    disabled: { control: 'boolean' },
    searchable: { control: 'boolean' },
    isMultiple: { control: 'boolean' },
  },
  args: { // default value
    label: 'Label',
    placeholder: 'Select user...',
  },
} satisfies Meta<typeof formSelect>;

export const DefaultSelect: StoryFn<typeof formSelect> = (args) => ({
  components: { formSelect },
  setup() {
    const value = ref('');

    return {
      args,
      value,
      options: selectOptions,
    };
  },
  template: `<div>
    <formSelect
      v-bind="args"
      v-model:value="value"
      :options="options"
    />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
  </div>`,
});

export const SearchableSelect: StoryFn<typeof formSelect> = (args) => ({
  components: { formSelect },
  setup() {
    const value = ref('');

    return {
      args,
      value,
      options: selectOptions,
    };
  },
  template: `<div>
    <formSelect
      v-bind="args"
      v-model:value="value"
      :options="options"
      searchable
    />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
  </div>`,
});

export const SearchableMultiSelect: StoryFn<typeof formSelect> = (args) => ({
  components: { formSelect },
  setup() {
    const value = ref([]);

    return {
      args,
      value,
      options: selectOptions,
    };
  },
  template: `<div>
    <formSelect
      v-bind="args"
      v-model:value="value"
      :options="options"
      searchable
      is-multiple
    />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
  </div>`,
});
