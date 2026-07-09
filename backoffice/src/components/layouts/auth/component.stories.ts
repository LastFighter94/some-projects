import { vueRouter } from 'storybook-vue3-router';
import type { Meta, StoryFn } from '@storybook/vue3';
import { authLayout } from '@/components/layouts/auth/index.ts';

/**
 * import { authLayout } from '@/components/layout/auth';
 */
export default {
  title: 'Components / Layouts / Auth',
  component: authLayout,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof authLayout>;

const BasicTemplate: StoryFn<typeof authLayout> = (args) => ({
  components: { authLayout },
  setup() {
    return { args };
  },
  template: `<authLayout v-bind="args">
    <div>
      slot data
    </div>
  </authLayout>`,
});

export const Auth = BasicTemplate.bind({});

Auth.decorators = [
  vueRouter(),
];
