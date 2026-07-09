import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { formSortable } from '@/components/form/sortable/index.ts';

/**
 * import { formSortable } from '@/components/form/sortable';
 */
export default {
  title: 'Components / Form / Sortable',
  // @ts-ignore-next-line
  component: formSortable,
  tags: ['autodocs'],
  argTypes: {
  },
  args: { // default value
  },
} satisfies Meta<typeof formSortable>;

export const Sortable: StoryFn<typeof formSortable> = (args) => ({
  components: { formSortable },
  setup() {
    const list = ref([
      { name: 'Сортировка элементов' },
      { name: 'Можно двигать только за иконку' },
      { name: 'И серый фон под элементом который сортируешь' },
    ]);

    return {
      args,
      list,
    };
  },
  template: `
    <formSortable v-bind="args" v-model:value="list">
      <template #body="{ row }">
        <div>
          {{ row.name }}
        </div>
      </template>
    </formSortable>

    <br/>
    <br/>
    <b>Result:</b>
    <pre>
      {{ list }}
    </pre>
  `,
});
