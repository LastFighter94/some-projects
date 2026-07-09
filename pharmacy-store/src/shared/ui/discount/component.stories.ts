import type { Meta, StoryObj } from '@storybook/vue3';
import UiDiscount from './component.vue';

/**
 * import { UiDiscount } from '@/shared/ui/discount';
 */
export default {
  title: 'Shared / Ui / Discount',
  component: UiDiscount,
  tags: ['autodocs'],
  args: {
    value: 432,
  },
} satisfies Meta<typeof UiDiscount>;
export const Default: StoryObj<typeof UiDiscount> = {
  args: {
    value: 432.53,
  },
};
