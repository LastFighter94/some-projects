import type { Meta, StoryFn } from '@storybook/vue3';
import { blockPageHeader } from '@/components/blocks/page-header/index.ts';
import { formSelect } from '@/components/form/select';

/**
 * import { blockPageHeader } from '@/components/blocks/page-header';
 */
export default {
  title: 'Components / Blocks / PageHeader',
  component: blockPageHeader,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
  },
  args: {
    title: 'Товары',
  },
} satisfies Meta<typeof blockPageHeader>;

export const PageHeader: StoryFn<typeof blockPageHeader> = (args) => ({
  components: { blockPageHeader, formSelect },
  setup() {
    return { args };
  },
  template: `<blockPageHeader v-bind="args">
    <template #filters>
      <formSelect placeholder="Код страны" />
      <formSelect placeholder="Название страны" />
      <formSelect placeholder="Активность" />
    </template>
  </blockPageHeader>`,
});
