import type { Meta, StoryObj } from '@storybook/vue3';
import { UiPrice } from './index';

const meta: Meta<typeof UiPrice> = {
  title: 'Shared/Ui/Price',
  component: UiPrice,
  tags: ['autodocs'],
  argTypes: {
    price: { control: 'number', description: 'Цена (₽)' },
    countFrom: { control: 'number', description: 'От скольки штук' },
    countTo: { control: 'number', description: 'До скольки штук' },
    count: { control: 'number', description: 'Количество в кружке' },
    variant: {
      control: { type: 'select' },
      options: ['default', 'outline'],
      description: 'Вариант отображения',
    },
  },
  args: {
    price: 14270,
    variant: 'default',
    countFrom: undefined,
    countTo: undefined,
    count: undefined,
  },
};
export default meta;

type Story = StoryObj<typeof UiPrice>;

export const Default: Story = {
  args: {
    price: undefined,
    countFrom: 20,
    countTo: 25,
  },
};

export const WithPrice: Story = {
  args: {
    price: 14520,
  },
};

export const CountOnly: Story = {
  args: {
    count: 7,
    price: undefined,
  },
};
