import type { Meta, StoryObj } from '@storybook/vue3';
import { UiOverlay } from '~/shared/ui/blocks/overlay/index';

const meta: Meta<typeof UiOverlay> = {
  title: 'Shared / Blocks / UiOverlay',
  component: UiOverlay,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};
export default meta;

type Story = StoryObj<typeof UiOverlay>;

export const InContainer: Story = {
  render: () => ({
    components: { UiOverlay },
    template: `
      <div style="display: flex; justify-content: center; align-items: center; width:500px; height:80vh; border-radius:12px; overflow:hidden; background:#f5f5f7;">
        <UiOverlay />
      </div>
    `,
  }),
};
