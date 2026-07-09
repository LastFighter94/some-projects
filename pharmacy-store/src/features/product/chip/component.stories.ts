import type { Meta, StoryObj } from '@storybook/vue3';
import ProductChip from './component.vue';
import { ProductChipType } from './model.ts';

/**
 * import { ProductChip } from '@/features/product/chip';
 */
export default {
  title: 'Features / Product / Chip',
  component: ProductChip,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: Object.values(ProductChipType) },
  },
} satisfies Meta<typeof ProductChip>;
type Story = StoryObj<typeof ProductChip>;

export const Recommend: Story = {
  args: {
    type: ProductChipType.RECOMMEND,
  },
};

export const IsFavorite: Story = {
  args: {
    type: ProductChipType.IS_IN_FAVORITE,
  },
};

export const NotFavorite: Story = {
  args: {
    type: ProductChipType.NOT_IN_FAVORITE,
  },
};

export const Recipe: Story = {
  args: {
    type: ProductChipType.RECIPE,
  },
};

export const HomeDelivery: Story = {
  args: {
    type: ProductChipType.DELIVERY_HOME,
  },
};

export const NoHomeDelivery: Story = {
  args: {
    type: ProductChipType.NO_DELIVERY_HOME,
  },
};

export const DeliveryByRecipe: Story = {
  args: {
    type: ProductChipType.DELIVERY_RECIPE,
  },
};
