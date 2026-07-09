import type { Meta, StoryObj } from '@storybook/vue3';
import ProductSlider from './component.vue';

/**
 * import { ProductSlider } from '@/features/product/slider';
 */
export default {
  title: 'Features / Product / Slider',
  component: ProductSlider,
  tags: ['autodocs'],
  args: {
    slides: [
      {
        id: '1',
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
      },
      {
        id: '1',
        chips: [],
        title:
          'Дона порошок для приготовления раствора для приема внутрь 1,5 г 20 шт',
        description: [
          { name: 'Производитель', value: 'Dr. Reddy_s Laboratories' },
          { name: 'Страна производства', value: 'Индия' },
          { name: 'Действующее вещество (МНН)', value: 'Ибупрофен' },
        ],
        price: {
          value: 432,
          discount: {
            byNum: 0,
            byPercent: 0,
          },
        },
        purchaseProps: {
          bonus: 310.5,
          isQuickPurchaseAllowed: false,
        },
      },
    ],
  },
} satisfies Meta<typeof ProductSlider>;
type Story = StoryObj<typeof ProductSlider>;

export const Default: Story = {
  args: {},
};
