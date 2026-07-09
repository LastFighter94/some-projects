import type { Meta, StoryFn } from '@storybook/vue3';
import { uiToast } from '@/components/ui/toast/index.ts';
import { UIToastViews } from '@/components/ui/toast/model.ts';

/**
 * import { uiToast } from '@/components/ui/toast';
 */
export default {
  title: 'Components / Ui / Toast',
  component: uiToast,
  tags: ['autodocs'],
  argTypes: {
    view: { control: 'select', options: Object.values(UIToastViews) },
  },
  args: {
    title: 'Title toast',
    message: 'Message toast',
    view: UIToastViews.primary,
  },
} satisfies Meta<typeof uiToast>;

export const ToastPrimary: StoryFn<typeof uiToast> = (args) => ({
  components: { uiToast },
  setup() {
    return { args };
  },
  template: `
    <div style="color: blue">
      <uiToast v-bind="args" />
    </div>`,
});

export const ToastPrimaryError: StoryFn<typeof uiToast> = (args) => ({
  components: { uiToast },
  setup() {
    return { args };
  },
  template: `
    <div style="color: blue">
      <uiToast v-bind="args" :is-error="true" />
    </div>`,
});

export const ToastViewSecondary: StoryFn<typeof uiToast> = (args) => ({
  components: { uiToast },
  setup() {
    return { args, UIToastViews };
  },
  template: `
    <div style="color: blue">
      <uiToast v-bind="args" :view="UIToastViews.secondary" />
    </div>`,
});

export const ToastViewSecondaryError: StoryFn<typeof uiToast> = (args) => ({
  components: { uiToast },
  setup() {
    return { args, UIToastViews };
  },
  template: `
    <div style="color: blue">
      <uiToast v-bind="args" :view="UIToastViews.secondary" :is-error="true" />
    </div>`,
});
