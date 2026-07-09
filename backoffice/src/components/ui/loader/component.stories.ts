import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { uiLoader } from '@/components/ui/loader/index.ts';

/**
 * import { uiLoader } from '@/components/ui/loader';
 */
export default {
  title: 'Components / Ui / Loader',
  component: uiLoader,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'number' },
  },
} satisfies Meta<typeof uiLoader>;

export const Loader: StoryFn<typeof uiLoader> = (args) => ({
  components: { uiLoader },
  setup() {
    return { args };
  },
  template: `
    <div style="color: blue">
      <ui-loader v-bind="args" />
    </div>`,
});

export const LoaderIsSuccess: StoryFn<typeof uiLoader> = (args) => ({
  components: { uiLoader },
  setup() {
    const value = ref('');

    return {
      args,
      value,
    };
  },
  template: `<div style="color: blue">
      <ui-loader is-success />
      </div>`,
});
