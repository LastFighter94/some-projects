import type { Meta, StoryObj } from '@storybook/vue3';
import CatalogPage from './index.vue';

export default {
  title: 'Pages / Catalog',
  component: CatalogPage,
  tags: ['autodocs'],
} satisfies Meta<typeof CatalogPage>;
type Story = StoryObj<typeof CatalogPage>;

export const Default: Story = {};
