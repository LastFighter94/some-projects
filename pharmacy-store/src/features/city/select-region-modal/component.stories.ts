import type { Meta, StoryObj } from '@storybook/vue3';
import SelectRegionModal from './component.vue';

export default {
  title: 'Features / Header / RegionModal',
  component: SelectRegionModal,
  tags: ['autodocs'],
} satisfies Meta<typeof SelectRegionModal>;
type Story = StoryObj<typeof SelectRegionModal>;

export const Default: Story = {};
