import type { Meta, StoryObj } from '@storybook/vue3';
import ProductCardTile from './component.vue';
import { ProductCardDeliveryType } from '../model.ts';

/**
 * import { ProductCardTile } from '@/features/product/card';
 */
export default {
  title: 'Features / Product / Card / Tile [Only GZ theme]',
  component: ProductCardTile,
  tags: ['autodocs'],
  args: {
    bonus: 310.5,
    chips: [],
    title: 'Но-шпа Дуо таблетки 40 мг+500 мг 12 шт',
    list: [
      { name: 'Производитель', value: 'Dr. Reddy_s Laboratories' },
      { name: 'Страна производства', value: 'Индия' },
      { name: 'Действующее вещество (МНН)', value: 'Ибупрофен' },
    ],
    priceCheaper: 4510,
    deliveryType: ProductCardDeliveryType.PICKUP,
    price: 432,
    discountedPrice: 273,
    discountPercent: 10,
    isQuickPurchaseAllowed: true,
  },
} satisfies Meta<typeof ProductCardTile>;
type Story = StoryObj<typeof ProductCardTile>;

export const Default: Story = {
  args: {},
};
export const WithoutDiscount: Story = {
  args: {
    priceCheaper: 0,
    price: 432,
    discountedPrice: 0,
    discountPercent: 0,
  },
};
