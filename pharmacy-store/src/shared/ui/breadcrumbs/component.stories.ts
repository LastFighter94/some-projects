import type { Meta, StoryObj } from '@storybook/vue3';
import UiBreadcrumbs from './component.vue';

/**
 * import { UiBreadcrumbs } from '@/shared/ui/breadcrumbs';
 */
export default {
  title: 'Shared / Ui / Breadcrumbs',
  component: UiBreadcrumbs,
  tags: ['autodocs'],
  args: {
    list: [
      { name: 'Главная', link: '/' },
      { name: 'Лекарства', link: '/' },
      { name: 'Нурофен' },
    ],
  },
} satisfies Meta<typeof UiBreadcrumbs>;
type Story = StoryObj<typeof UiBreadcrumbs>;

export const Default: Story = {
  args: {},
};
