import type { Meta, StoryObj } from '@storybook/vue3';
import UiContainer from './component.vue';

export default {
  title: 'Shared / Blocks / Container',
  component: UiContainer,
  tags: ['autodocs'],
  argTypes: {
    withPaddings: {
      control: 'boolean',
      description: 'Apply inner paddings',
      defaultValue: true,
    },
  },
} satisfies Meta<typeof UiContainer>;

type Story = StoryObj<typeof UiContainer>;

export const Default: Story = {
  args: {
    withPaddings: true,
  },
  render: (args) => ({
    components: { UiContainer },
    setup: () => ({ args }),
    template: `
      <UiContainer v-bind="args">
        <div style="background: #eee; padding: 20px; text-align: center;">
          Slot content inside UiContainer
        </div>
      </UiContainer>
    `,
  }),
};
