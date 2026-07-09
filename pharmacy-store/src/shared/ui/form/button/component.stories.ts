import type { Meta, StoryFn } from '@storybook/vue3';
import { ButtonSize, ButtonStyle } from './model.ts';
import { FormButton } from '@/shared/ui/form/button/index.ts';

/**
 * import { FormButton } from '@/shared/ui/form/button';
 */
export default {
  title: 'Shared / Form / Button',
  component: FormButton,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'text',
    },
    styleType: {
      control: 'select',
      options: Object.values(ButtonStyle),
    },
    size: {
      control: 'select',
      options: Object.values(ButtonSize),
    },
  },
} satisfies Meta<typeof FormButton>;
type Story = StoryFn<typeof FormButton>;

const Template: Story = (args) => ({
  components: { FormButton },
  setup() {
    return {
      args,
    };
  },
  template: `<div style="display: flex; flex-flow: row wrap; gap: 20px;">
    <FormButton v-bind="args">Submit button</FormButton>
    <FormButton v-bind="args" disabled>Disabled button</FormButton>
  </div>`,
});

export const DefaultFilled = Template;

export const Border = Template.bind({});
Border.args = { styleType: ButtonStyle.BORDER };

export const Secondary = Template.bind({});
Secondary.args = { styleType: ButtonStyle.SECONDARY };

export const FilledLarge = Template.bind({});
FilledLarge.args = { styleType: ButtonStyle.FILLED, size: ButtonSize.LARGE };

export const BorderLarge = Template.bind({});
BorderLarge.args = { styleType: ButtonStyle.BORDER, size: ButtonSize.LARGE };

export const FilledSmall = Template.bind({});
FilledSmall.args = { styleType: ButtonStyle.FILLED, size: ButtonSize.SMALL };

export const BorderSmall = Template.bind({});
BorderSmall.args = { styleType: ButtonStyle.BORDER, size: ButtonSize.SMALL };
