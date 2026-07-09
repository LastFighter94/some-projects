import type { Meta, StoryFn } from '@storybook/vue3';
import Component from './component.vue';

export default {
  title: 'Shared/UI/RangeSlider',
  component: Component,
  argTypes: {
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    modelValueFrom: { control: 'number' },
    modelValueTo: { control: 'number' },
  },
} as Meta<typeof Component>;

const Template: StoryFn<typeof Component> = (args) => ({
  components: { Component },
  setup() {
    return { args };
  },
  template: `
    <Component
      v-bind="args"
      @update:modelValueFrom="args.modelValueFrom = $event"
      @update:modelValueTo="args.modelValueTo = $event"
    />
  `,
});

export const Default = Template.bind({});
Default.args = {
  min: 0,
  max: 100,
  step: 1,
  modelValueFrom: 20,
  modelValueTo: 80,
};
