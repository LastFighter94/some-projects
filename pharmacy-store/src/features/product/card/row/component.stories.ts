import type { Meta, StoryObj } from '@storybook/vue3';
import ProductCard from './component.vue';
import { ProductCardDeliveryType } from '../model';
import { THEME } from '@/shared/lib/theme';

/**
 * import { ProductCardRow } from '@/features/product/card';
 */
export default {
  title: 'Features / Product / Card / Row',
  component: ProductCard,
  tags: ['autodocs'],
  args: {
    chips: [],
    title: 'Но-шпа Дуо таблетки 40 мг+500 мг 12 шт',
    description: [
      { name: 'Производитель', value: 'Dr. Reddy_s Laboratories' },
      { name: 'Страна производства', value: 'Индия' },
      { name: 'Действующее вещество (МНН)', value: 'Ибупрофен' },
    ],
    price: {
      value: 432,
      discount: {
        byNum: 273,
        byPercent: 10,
      },
    },
    purchaseProps: {
      bonus: 31,
      isQuickPurchaseAllowed: true,
    },
    isDesktop: true,
  },
} satisfies Meta<typeof ProductCard>;
type Story = StoryObj<typeof ProductCard>;

export const Default: Story = {
  args: {},
};
export const Theme: Story = {
  args:
    import.meta.env.VITE_THEME === '366'
      ? {
          purchaseProps: {
            bonus: 310.5,
            isQuickPurchaseAllowed: false,
          },
          price: {
            value: 1520.45,
            discount: {
              byNum: 0,
              byPercent: 0,
            },
          },
          chips: [],
          title: 'Релиф суппозитории ректальные N12',
        }
      : {
          themeProps: {
            [THEME.GZ]: {
              cheapestPrice: 310,
              deliveryType: ProductCardDeliveryType.PICKUP,
            },
          },
        },
};
