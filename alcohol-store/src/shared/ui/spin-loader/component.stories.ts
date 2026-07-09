import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { UiSpinLoader } from '@/shared/ui/spin-loader/index.ts';

/**
 * import { UiSpinLoader } from '@/shared/ui/spin-loader'
 */
export default {
  title: 'Shared / Ui / SpinLoader',
  component: UiSpinLoader,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'number' },
  },
} satisfies Meta<typeof UiSpinLoader>;

export const SpinLoader: StoryFn<typeof UiSpinLoader> = (args) => ({
  components: { UiSpinLoader },
  setup() {
    return { args };
  },
  template: `
    <div style="color: #00997B">
      <UiSpinLoader v-bind="args" />
    </div>`,
});

export const SpinLoaderIsSuccess: StoryFn<typeof UiSpinLoader> = (args) => ({
  components: { UiSpinLoader },
  setup() {
    const value = ref('');

    return {
      args,
      value,
    };
  },
  template: `
    <div style="color: #004B80">
      <UiSpinLoader is-success />
    </div>`,
});
