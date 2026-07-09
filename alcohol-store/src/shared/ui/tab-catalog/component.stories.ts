import type { Meta, StoryObj } from '@storybook/vue3';
import {
  UiTabCatalog,
  TAB_CATALOG_DEFAULTS,
  TAB_CATALOG_VARIANTS,
} from '~/shared/ui/tab-catalog';

const meta = {
  title: 'Shared / Ui / TabCatalog',
  component: UiTabCatalog,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: { expanded: true, sort: 'requiredFirst' },
  },
  args: {
    text: 'Text',
    count: undefined,
    disabled: false,
    selected: false,
    variant: TAB_CATALOG_DEFAULTS.variant,
  },
  argTypes: {
    text: { control: 'text' },
    count: {
      control: { type: 'number', min: 0 },
      table: { category: 'State' },
    },
    disabled: { control: 'boolean' },
    selected: { control: 'boolean' },
    variant: {
      control: 'select',
      options: TAB_CATALOG_VARIANTS,
    },
  },
  render: (args) => ({
    components: { UiTabCatalog },
    setup: () => ({ args }),
    template: `<UiTabCatalog v-bind="args" v-model:selected="args.selected" />`,
  }),
} satisfies Meta<typeof UiTabCatalog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ProductTab: Story = {
  args: { text: 'Text', count: undefined, variant: 'product-tab' },
};

export const CatalogTab: Story = {
  args: { text: 'Text', count: undefined, variant: 'catalog-tab' },
};

export const WithCount: Story = {
  args: { text: '', count: 3, variant: 'with-count' },
};

export const Disabled: Story = {
  args: { text: 'Disabled', disabled: true },
};

export const Selected: Story = {
  args: { text: 'Selected', selected: true },
};

export const SelectedDisabled: Story = {
  args: { text: 'Selected', selected: true, disabled: true },
};
