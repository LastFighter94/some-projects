import type { Meta, StoryFn } from '@storybook/vue3';
import CatalogFilterItem from './component.vue';

export default {
  title: 'Shared / Catalog / FilterItem',
  component: CatalogFilterItem,
  tags: ['autodocs'],
} satisfies Meta<typeof CatalogFilterItem>;

export const Default: StoryFn<typeof CatalogFilterItem> = (args) => ({
  components: { CatalogFilterItem },
  setup() {
    return {
      args,
    };
  },
  template: '<CatalogFilterItem v-bind="args" />',
});
