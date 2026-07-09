import type { Meta, StoryObj } from '@storybook/vue3';
import BuyCheaper from './component.vue';

/**
 * import { BuyCheaper } from '@/features/product/buy-cheaper';
 */
export default {
  title: 'Features / Product / Buy cheaper [only GZ theme]',
  component: BuyCheaper,
  tags: ['autodocs'],
  args: {
    amount: 13310,
  },
} satisfies Meta<typeof BuyCheaper>;
type Story = StoryObj<typeof BuyCheaper>;

export const Default: Story = {};
