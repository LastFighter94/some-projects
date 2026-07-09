import type { Meta, StoryObj } from '@storybook/vue3';
import UiContainer from './component.vue';

/**
 * import { UiContainer } from '@/shared/ui/blocks/container';
 */
export default {
  title: 'Shared / Blocks / Container',
  component: UiContainer,
  tags: ['autodocs'],
} satisfies Meta<typeof UiContainer>;
type Story = StoryObj<typeof UiContainer>;

export const Default: Story = {
  args: {},
};
