import type { Meta, StoryObj } from '@storybook/vue3';
import HeaderSearchMobile from './component.vue';

export default {
  title: 'Features / Header / SearchMobile',
  component: HeaderSearchMobile,
  tags: ['autodocs'],
} satisfies Meta<typeof HeaderSearchMobile>;
type Story = StoryObj<typeof HeaderSearchMobile>;

export const Default: Story = {};
