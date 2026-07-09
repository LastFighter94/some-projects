import type { Meta, StoryObj } from '@storybook/vue3';
import { UiTabFilter } from '~/shared/ui/tab-filter/index';

const meta = {
  title: 'Shared/Ui/TabFilter',
  component: UiTabFilter,
  tags: ['autodocs'],
  args: {
    text: 'Tab',
    selected: false,
  },
  argTypes: {
    text: { control: 'text' },
    selected: { control: 'boolean' },
  },
  render: (args) => ({
    components: { UiTabFilter },
    setup: () => ({ args }),
    template: `<UiTabFilter v-bind="args" v-model:selected="args.selected" />`,
  }),
} satisfies Meta<typeof UiTabFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = {
  args: {
    text: 'Tab selected',
    selected: true,
  },
};
