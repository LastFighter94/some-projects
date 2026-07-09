import { ref } from 'vue';
import type { Meta, StoryFn } from '@storybook/vue3';
import UiPagination from './component.vue';

/**
 * import { UiPagination } from '@/shared/ui/pagination';
 */
export default {
  title: 'Shared / Ui / Pagination',
  component: UiPagination,
  tags: ['autodocs'],
  args: {
    totalPages: 10,
  },
} satisfies Meta<typeof UiPagination>;

export const Default: StoryFn<typeof UiPagination> = () => ({
  components: { UiPagination },
  setup() {
    return {
      page: ref(1),
      totalPages: ref(350),
    };
  },
  template: '<UiPagination v-model:page="page" :total-pages="totalPages" />',
});
