import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { uiDraggableTree } from '@/components/ui/draggable-tree/index.ts';

const items = [
  { value: 2, label: 'name 2', parentValue: 1 },
  { value: 1, label: 'name 1' },
  { value: 3, label: 'name 3', parentValue: 1 },
  { value: 4, label: 'name 4' },
  { value: 5, label: 'name 5', parentValue: 3 },
  { value: 6, label: 'name 6', parentValue: 3 },
  { value: 7, label: 'name x7', parentValue: 4 },
];

/**
 * import { uiDraggableTree } from '@/components/ui/tree';
 */
export default {
  title: 'Components / Ui / DraggableTree',
  // @ts-ignore-next-line
  component: uiDraggableTree,
  tags: ['autodocs'],
  argTypes: {
  },
  args: { // default value
  },
} satisfies Meta<typeof uiDraggableTree>;

export const Tree: StoryFn<typeof uiDraggableTree> = (args) => ({
  components: { uiDraggableTree },
  setup() {
    const val = ref('');

    return {
      args,
      items,
      val,
    };
  },
  template: `<div>
    selected: {{ val }}
    <br />
    <br />
    <uiDraggableTree
      v-bind="args"
      :items="items"
      v-model:value="val"
      key-field="value"
      parent-field="parentValue"
    >
      <template #content="{ item }">
        {{ item.label }}
      </template>
    </uiDraggableTree>
  </div>`,
});
