import type { Meta, StoryFn } from '@storybook/vue3';
import UiIndicator from './component.vue';

export default {
  title: 'Shared/UI/Indicator',
  component: UiIndicator,
  argTypes: {
    modelValue: { control: { type: 'number', min: 0, max: 100, step: 1 } },
    step: { control: { type: 'number', min: 1, step: 1 } },
    disabled: { control: 'boolean' },
    isPercentage: { control: 'boolean' },
  },
} as Meta<typeof UiIndicator>;

const Template: StoryFn<typeof UiIndicator> = (args) => ({
  components: { UiIndicator },
  setup() {
    return { args };
  },
  template: `
    <div style="padding: 2rem">
    <UiIndicator
        v-bind="args"
        @update:modelValue="args.modelValue = $event"
    />
    <p style="margin-top: 1rem">Current Value: {{ args.modelValue }}%</p>
    </div>
  `,
});

export const Default = Template.bind({});
Default.args = {
  modelValue: 40,
  step: 1,
  disabled: false,
  isPercentage: true,
};

export const Disabled = Template.bind({});
Disabled.args = {
  modelValue: 60,
  step: 1,
  disabled: true,
  isPercentage: true,
};
