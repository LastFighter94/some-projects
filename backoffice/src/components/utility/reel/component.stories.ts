import type { Meta, StoryFn } from '@storybook/vue3';
import { utilityReel } from '@/components/utility/reel/index.ts';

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
 * import { utilityReel } from '@/components/utility/reel/index.ts';
 */
export default {
  title: 'Components / Utility / Reel',
  // @ts-ignore-next-line
  component: utilityReel,
  tags: ['autodocs'],
  argTypes: {
  },
} satisfies Meta<typeof utilityReel>;

export const Tree: StoryFn<typeof utilityReel> = (args) => ({
  components: { utilityReel },
  setup() {
    return {
      args,
      items,
    };
  },
  template: `
    <utilityReel v-bind="args">
      <div v-for="n in 15"
           :key="n"
           is-tab-item
      >
        Кликабельный элемент {{ n }}
      </div>
    </utilityReel>
  `,
});
