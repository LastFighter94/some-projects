import type { Meta, StoryObj } from '@storybook/vue3';
import UiPrice from './component.vue';
import { ProductChip, ProductChipType } from '@/features/product/chip';

/**
 * import { UiPrice } from '@/shared/ui/price';
 */
export default {
  title: 'Shared / Ui / price',
  component: UiPrice,
  tags: ['autodocs'],
  args: {
    label: import.meta.env.VITE_THEME === 'gz' ? 'Цена' : '',
    price: 432,
  },
} satisfies Meta<typeof UiPrice>;
type Story = StoryObj<typeof UiPrice>;

export const Discount: Story = {
  render: (args: any) => ({
    components: { UiPrice, ProductChip },
    setup() {
      return {
        args,
        type: ProductChipType.DISCOUNT,
      };
    },
    template:
      '<UiPrice v-bind="args"><ProductChip label="-10%" :type="type" /></UiPrice>',
  }),
  args: {
    discountPrice: 273,
  },
};

export const Default: StoryObj<typeof UiPrice> = {
  args: {
    price: 432.53,
  },
};
