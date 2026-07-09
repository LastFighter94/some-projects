import type { Meta, StoryFn } from '@storybook/vue3';
import { featureAuthForm } from '@/features/base/auth-form';

/**
 * import { featureAuthForm } from '@/features/base/auth-form';
 */
export default {
  title: 'Features / Base / AuthForm',
  component: featureAuthForm,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof featureAuthForm>;

export const AuthForm: StoryFn<typeof featureAuthForm> = (args) => ({
  components: { featureAuthForm },
  setup() {
    return { args };
  },
  template: '<featureAuthForm v-bind="args" />',
});
