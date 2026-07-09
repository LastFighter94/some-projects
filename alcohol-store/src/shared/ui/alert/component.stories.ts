import type { Meta, StoryObj } from '@storybook/vue3';
import { UiAlert } from '~/shared/ui/alert';

const meta: Meta<typeof UiAlert> = {
  title: 'Shared/Ui/Alert',
  component: UiAlert,
  tags: ['autodocs'],
  argTypes: {
    text: { control: 'text', description: 'Текст внутри уведомления' },
    danger: {
      control: 'boolean',
      description: 'Вариант уведомления с выделением (опасность)',
    },
    icon: {
      control: 'boolean',
      description: 'иконкиа',
    },
  },
  args: {
    text: 'Товар добавлен в избранное',
    danger: false,
    icon: false,
  },
};

export default meta;

type Story = StoryObj<typeof UiAlert>;

export const Default: Story = {
  args: {
    text: 'Товар добавлен в избранное',
    danger: false,
    icon: true,
  },
};

export const Warning: Story = {
  args: {
    text: 'Товар добавлен в избранное',
    danger: true,
    icon: false,
  },
};
