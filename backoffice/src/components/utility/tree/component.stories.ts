import type { Meta, StoryFn } from '@storybook/vue3';
import { utilityTree } from '@/components/utility/tree/index.ts';

const items = [
  { id: 2, name: 'name 2', parentId: 1 },
  { id: 1, name: 'name 1' },
  { id: 3, name: 'name 3', parentId: 1 },
  { id: 4, name: 'name 4' },
  { id: 5, name: 'name 5', parentId: 3 },
  { id: 6, name: 'name 6', parentId: 3 },
  { id: 7, name: 'name x7', parentId: 22 },
];

/**
 * import { utilityTree } from '@/components/ui/utility/index.ts';
 */
export default {
  title: 'Components / Utility / Tree',
  // @ts-ignore-next-line
  component: utilityTree,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof utilityTree>;

export const Tree: StoryFn<typeof utilityTree> = (args) => ({
  components: { utilityTree },
  setup() {
    return {
      args,
      items,
    };
  },
  template: `
    <utilityTree v-bind="args" :items="items">
      <template #content="{ item, toggle, level, hasChildren, isOpened }">
        <div @click="toggle(item)">
          <span v-if="hasChildren">
            {{ isOpened ? '-' : '+' }}
          </span>
          {{ item.name }}
        </div>
      </template>
    </utilityTree>
  `,
});
