import type { Meta, StoryObj } from '@storybook/vue3';
import ProductDetailedCounter from './component.vue';

/**
 * import { ProductDetailedCounter } from '@/features/product/detailed-counter';
 */
export default {
  title: 'Features / Product / Detailed Counter',
  component: ProductDetailedCounter,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof ProductDetailedCounter>;
type Story = StoryObj<typeof ProductDetailedCounter>;

export const Default: Story = {
  args: {},
};
