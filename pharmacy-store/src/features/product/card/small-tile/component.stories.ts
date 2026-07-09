import type { Meta, StoryObj } from '@storybook/vue3';
import ProductCardSmallTile from './component.vue';

/**
 * import { ProductCardSmallTile } from '@/features/product/card';
 */
export default {
  title: 'Features / Product / Card / Small Tile',
  component: ProductCardSmallTile,
  tags: ['autodocs'],
  args: {
    chips: [],
    title:
      'Дона порошок для приготовления раствора для приема внутрь 1,5 г 20 шт',
    description: [
      { name: 'Производитель', value: 'Dr. Reddy_s Laboratories' },
      { name: 'Страна производства', value: 'Индия' },
      { name: 'Действующее вещество (МНН)', value: 'Ибупрофен' },
    ],
    price: {
      value: 15432,
      discount: {
        byNum: 16273,
        byPercent: 10,
      },
    },
    purchaseProps: {
      bonus: 310.5,
      isQuickPurchaseAllowed: false,
    },
    isDesktop: true,
  },
} satisfies Meta<typeof ProductCardSmallTile>;
type Story = StoryObj<typeof ProductCardSmallTile>;

export const Default: Story = {
  args: {},
};
export const WithoutDiscount: Story = {
  args: {
    price: {
      value: 432,
      discount: {
        byNum: 0,
        byPercent: 0,
      },
    },
  },
};
