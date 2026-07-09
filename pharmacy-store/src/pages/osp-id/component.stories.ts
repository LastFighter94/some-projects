import type { Meta, StoryObj } from '@storybook/vue3';
import OspIdPage from './index.vue';

export default {
  title: 'Pages / CatalogId',
  component: OspIdPage,
  tags: ['autodocs'],
} satisfies Meta<typeof OspIdPage>;
type Story = StoryObj<typeof OspIdPage>;

export const Default: Story = {};
