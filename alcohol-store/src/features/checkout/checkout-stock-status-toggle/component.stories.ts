import type { Meta, StoryObj } from '@storybook/vue3';
import { UiStockStatusToggle } from '~/features/checkout/checkout-stock-status-toggle/index';

const meta: Meta<typeof UiStockStatusToggle> = {
  title: 'shared/Ui/StockStatusToggle',
  component: UiStockStatusToggle,
  tags: ['autodocs'],
  argTypes: {
    modelValue: {
      control: 'text',
    },
    options: {
      control: 'object',
    },
  },
};

export default meta;
type Story = StoryObj<typeof UiStockStatusToggle>;

export const Default: Story = {
  name: 'Default',
  args: {
    modelValue: 'available',
    options: [
      {
        value: 'unavailable',
        label: 'В наличии',
        subLabel: 'Товар доступен',
      },
      {
        value: 'available',
        label: 'Нет в наличии',
        subLabel: 'Товар недоступен',
      },
    ],
  },
};
