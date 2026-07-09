import type { Meta, StoryObj } from '@storybook/vue3';
import FavoriteButton from './component.vue';

/**
 * import { FavoriteButton } from '@/features/product/favorite-button';
 */
export default {
  title: 'Features / Product / Favorite button',
  component: FavoriteButton,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof FavoriteButton>;
type Story = StoryObj<typeof FavoriteButton>;

export const Default: Story = {
  args: {},
};
