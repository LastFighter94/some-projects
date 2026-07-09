import type { Meta, StoryFn } from '@storybook/vue3';
import type { RangeSelectorType } from '~/shared/ui/multi-range-selector';
import { UiMultiRangeSelector } from '~/shared/ui/multi-range-selector';

export default {
  title: 'Shared/Ui/MultiRangeSelector',
  component: UiMultiRangeSelector,
  argTypes: {
    modelValue: {
      control: { type: 'number', min: 0, max: 3 },
      description: 'Active range index (0 to 3)',
    },
  },
} as Meta<typeof UiMultiRangeSelector>;

const Template: StoryFn<typeof UiMultiRangeSelector> = (
  args,
  { updateArgs },
) => ({
  components: { UiMultiRangeSelector },
  setup() {
    const onUpdateModelValue = (value: RangeSelectorType) =>
      updateArgs({ modelValue: value });

    return { args, onUpdateModelValue };
  },
  template: `
    <UiMultiRangeSelector
        v-bind="args"
        @update:modelValue="onUpdateModelValue"
    />
  `,
});

export const Default = Template.bind({});
Default.args = {
  modelValue: 2,
};
