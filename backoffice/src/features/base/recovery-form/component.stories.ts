import type { Meta, StoryFn } from '@storybook/vue3';
import { featureRecoveryForm } from '@/features/base/recovery-form';

/**
 * import { featureRecoveryForm } from '@/features/base/recovery-form';
 */
export default {
  title: 'Features / Base / RecoveryForm',
  component: featureRecoveryForm,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof featureRecoveryForm>;

export const RecoveryForm: StoryFn<typeof featureRecoveryForm> = (args) => ({
  components: { featureRecoveryForm },
  setup() {
    return { args };
  },
  template: '<featureRecoveryForm v-bind="args" />',
});
