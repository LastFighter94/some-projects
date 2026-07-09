import type { Meta, StoryObj } from '@storybook/vue3';
import AddToBasket from './component.vue';

/**
 * import { AddToBasket } from '@/features/product/add-to-basket';
 */
export default {
  title: 'Features / Product / Add To Basket',
  component: AddToBasket,
  tags: ['autodocs'],
  args: {
    min: 0,
    max: 10,
    isQuickPurchaseAllowed: false,
  },
} satisfies Meta<typeof AddToBasket>;
type Story = StoryObj<typeof AddToBasket>;

export const Default: Story = {};

export const WithQuickButton: Story = {
  args: {
    isQuickPurchaseAllowed: true,
  },
};

export const Full: Story = {
  args: {
    isQuickPurchaseAllowed: true,
    full: true,
  },
};
export const Column: Story = {
  render: () => ({
    components: { AddToBasket },
    setup() {
      return {
        isQuickBtn: import.meta.env.VITE_THEME !== '366',
      };
    },
    template:
      '<AddToBasket style="display: flex; flex-direction: column; align-items: center;" :is-quick-purchase-allowed="isQuickBtn"></AddToBasket>',
  }),
};
