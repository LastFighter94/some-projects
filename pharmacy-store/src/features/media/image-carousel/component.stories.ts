import type { Meta, StoryObj } from '@storybook/vue3';
import ImageCarousel from './component.vue';

/**
 * import { ImageCarousel } from '@/features/product/image-carousel';
 */
export default {
  title: 'Entities / Product / Image Carousel',
  component: ImageCarousel,
  tags: ['autodocs'],
  args: {},
} satisfies Meta<typeof ImageCarousel>;
type Story = StoryObj<typeof ImageCarousel>;

export const Default: Story = {
  args: {},
};
