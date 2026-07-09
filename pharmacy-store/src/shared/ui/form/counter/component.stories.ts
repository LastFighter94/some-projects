import type { Meta, StoryObj } from '@storybook/vue3';
import FormCounter from './component.vue';

/**
 * import { FormCounter } from '@/shared/ui/form/counter';
 */
export default {
  title: 'Shared / Form / Counter',
  component: FormCounter,
  tags: ['autodocs'],
  args: {
    text: '10 шт.',
    blockRemoveBtn: false,
    blockAddBtn: false,
  },
} satisfies Meta<typeof FormCounter>;
type Story = StoryObj<typeof FormCounter>;

export const Default: Story = {
  args: {},
};
export const Disabled: Story = {
  args: {
    blockAddBtn: true,
  },
};
