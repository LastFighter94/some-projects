import type { Meta, StoryFn } from '@storybook/vue3';
import { formButton } from '@/components/form/button/index.ts';
import { FormButtonColors, FormButtonGaps, FormButtonViews } from '@/components/form/button/model.ts';

/**
 * import { formButton } from '@/components/form/button';
 */
export default {
  title: 'Components / Form / Button',
  component: formButton,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    block: { control: 'boolean' },
    view: { control: 'select', options: Object.values(FormButtonViews) },
    gaps: { control: 'select', options: Object.values(FormButtonGaps) },
    color: { control: 'select', options: Object.values(FormButtonColors) },
    // backgroundColor: { control: 'color' },
    // onClick: { action: 'clicked' }
  },
  args: { // default value
    view: FormButtonViews.primary,
    gaps: FormButtonGaps.small,
    color: FormButtonColors.blue,
  },
} satisfies Meta<typeof formButton>;

const Template: StoryFn<typeof formButton> = (args) => ({
  components: { formButton },
  setup() {
    return { args };
  },
  template: `<div style="display: flex; grid-column-gap: 20px">
    <formButton v-bind="args">Submit button</formButton>
    <formButton v-bind="args" disabled>Disabled button</formButton>
    <formButton v-bind="args" is-loading>Disabled button</formButton>
    <formButton v-bind="args" is-loading disabled>Disabled button</formButton>
    <formButton v-bind="args" is-loading is-success>Disabled button</formButton>
  </div>`,
});

export const DefaultButton: StoryFn<typeof formButton> = (args) => ({
  components: { formButton },
  setup() {
    return { args };
  },
  template: '<formButton v-bind="args">{{ $t("ui.button") }}</formButton>',
});

export const PrimaryButtonBlue = Template.bind({});
PrimaryButtonBlue.args = { view: FormButtonViews.primary, color: FormButtonColors.blue };

export const PrimaryButtonBlack = Template.bind({});
PrimaryButtonBlack.args = { view: FormButtonViews.primary, color: FormButtonColors.black };

export const PrimaryButtonRed = Template.bind({});
PrimaryButtonRed.args = { view: FormButtonViews.primary, color: FormButtonColors.red };

export const SecondaryButtonBlue = Template.bind({});
SecondaryButtonBlue.args = { view: FormButtonViews.secondary, color: FormButtonColors.blue };

export const SecondaryButtonBlack = Template.bind({});
SecondaryButtonBlack.args = { view: FormButtonViews.secondary, color: FormButtonColors.black };

export const SecondaryButtonRed = Template.bind({});
SecondaryButtonRed.args = { view: FormButtonViews.secondary, color: FormButtonColors.red };

export const TertiaryButtonBlue = Template.bind({});
TertiaryButtonBlue.args = { view: FormButtonViews.tertiary, color: FormButtonColors.blue };

export const TertiaryButtonBlack = Template.bind({});
TertiaryButtonBlack.args = { view: FormButtonViews.tertiary, color: FormButtonColors.black };

export const TertiaryButtonRed = Template.bind({});
TertiaryButtonRed.args = { view: FormButtonViews.tertiary, color: FormButtonColors.red };

export const BlockButton: StoryFn<typeof formButton> = (args) => ({
  components: { formButton },
  setup() {
    return { args };
  },
  template: '<formButton v-bind="args" block>Block button</formButton>',
});
export const AllGapsButton: StoryFn<typeof formButton> = (args) => ({
  components: { formButton },
  setup() {
    return { args, FormButtonGaps };
  },
  template: `<div style="display: flex; grid-column-gap: 20px">
  <formButton v-bind="args" :gaps="FormButtonGaps.small">Small gaps button</formButton>
  <formButton v-bind="args" :gaps="FormButtonGaps.medium">Medium gaps button</formButton>
  <formButton v-bind="args" :gaps="FormButtonGaps.large">Large gaps button</formButton>
  </div>`,
});

export const WithIcon: StoryFn<typeof formButton> = (args) => ({
  components: { formButton },
  setup() {
    return { args, FormButtonGaps };
  },
  template: `<div style="display: flex; grid-column-gap: 20px">
  <formButton v-bind="args" icon="annotation">Submit</formButton>
  <formButton v-bind="args" icon="arrow-circle-left">Back</formButton>
  <formButton v-bind="args" icon="phone">Call</formButton>
  </div>`,
});

export const WithIconRight: StoryFn<typeof formButton> = (args) => ({
  components: { formButton },
  setup() {
    return { args, FormButtonGaps };
  },
  template: `<div style="display: flex; grid-column-gap: 20px">
  <formButton v-bind="args" icon="annotation" is-icon-right>Submit</formButton>
  <formButton v-bind="args" icon="arrow-circle-left" is-icon-right>Back</formButton>
  <formButton v-bind="args" icon="phone" is-icon-right>Call</formButton>
  <formButton v-bind="args" icon="plus-circle" is-icon-right>Call</formButton>
  <formButton v-bind="args" icon="play" is-icon-right>Settings</formButton>
  <formButton v-bind="args" icon="bell" is-icon-right>Notifications</formButton>
  </div>`,
});
