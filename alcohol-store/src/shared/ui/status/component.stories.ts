import type { Meta, StoryObj } from '@storybook/vue3';
import { UiStatus } from '~/shared/ui/status';

const meta: Meta<typeof UiStatus> = {
  title: 'Shared / Ui / Status',
  component: UiStatus,
  tags: ['autodocs'],
  argTypes: {
    text: { control: 'text', description: 'Текст статуса' },
  },
  args: {
    text: 'На модерации',
    icon: undefined,
  },
};
export default meta;

type Story = StoryObj<typeof UiStatus>;

export const Published: Story = {
  args: {
    text: 'Опубликован',
    icon: 'checkmark',
  },
};

export const OnModeration: Story = {
  args: {
    text: 'На модерации',
    icon: 'warningCircle',
  },
};
