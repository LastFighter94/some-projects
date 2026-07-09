import type { Meta, StoryObj } from '@storybook/vue3';
import ProductChipBonus from './component.vue';

/**
 * import { ProductChipBonus } from '@/features/product/chip-bonus';
 */
export default {
  title: 'Features / Product / Chip Bonus',
  component: ProductChipBonus,
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'number' },
  },
} satisfies Meta<typeof ProductChipBonus>;
type Story = StoryObj<typeof ProductChipBonus>;

export const Default: Story = {
  args: {
    value: 10,
  },
};
