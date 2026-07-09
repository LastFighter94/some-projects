import { vueRouter } from 'storybook-vue3-router';
import type { Meta, StoryFn } from '@storybook/vue3';
import { defaultLayout } from '@/components/layouts/default/index.ts';

/**
 * import { defaultLayout } from '@/components/layout/default';
 */
export default {
  title: 'Components / Layouts / Default',
  component: defaultLayout,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof defaultLayout>;

const BasicTemplate: StoryFn<typeof defaultLayout> = (args) => ({
  components: { defaultLayout },
  setup() {
    return { args };
  },
  template: `<defaultLayout v-bind="args">
    <div>
      slot data
    </div>
  </defaultLayout>`,
});

export const Default = BasicTemplate.bind({});

Default.decorators = [
  vueRouter(),
];
