import type { Meta, StoryFn } from '@storybook/vue3';
import { uiBreadcrumbs } from '@/components/ui/breadcrumbs/index.ts';
import { BreadcrumbItem } from '@/components/ui/breadcrumbs/model.ts';
import { RouterNames } from '@/router/model.ts';

const items: Array<BreadcrumbItem> = [
  { label: 'Товары', linkName: RouterNames.login },
  { label: 'Добавление нового товара', linkName: RouterNames.catalogProductsItem },
];

/**
 * import { uiBreadcrumbs } from '@/components/ui/breadcrumbs';
 */
export default {
  title: 'Components / Ui / Breadcrumbs',
  component: uiBreadcrumbs,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof uiBreadcrumbs>;

export const Breadcrumbs: StoryFn<typeof uiBreadcrumbs> = (args) => ({
  components: { uiBreadcrumbs },
  setup() {
    return {
      args,
      items,
    };
  },
  template: '<uiBreadcrumbs v-bind="args" :items="items" />',
});
