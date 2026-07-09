import type { Meta, StoryObj } from '@storybook/vue3';
import HeaderSearch from './component.vue';

export default {
  title: 'Features / Header / Search',
  component: HeaderSearch,
  tags: ['autodocs'],
} satisfies Meta<typeof HeaderSearch>;
type Story = StoryObj<typeof HeaderSearch>;

export const Default: Story = {};
