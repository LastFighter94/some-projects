import type { Meta, StoryFn } from '@storybook/vue3';
import { UtilityReel } from '@/shared/ui/utility/reel/index.ts';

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
 * import { UtilityReel } from '@/components/utility/reel/index.ts';
 */
export default {
  title: 'Shared / Utility / Reel',
  // @ts-ignore-next-line
  component: UtilityReel,
  tags: ['autodocs'],
  argTypes: {},
  args: {
    dragToScroll: true,
    scrollToClickedElement: true,
  },
} satisfies Meta<typeof UtilityReel>;

export const Reel: StoryFn<typeof UtilityReel> = (args) => ({
  components: { UtilityReel },
  setup() {
    return {
      args,
      items,
    };
  },
  template: `
    <UtilityReel v-bind="args">
      <div v-for="n in 15"
           :key="n"
           is-tab-item
           style="padding: 10px; background-color: #dfdfdf; cursor: pointer"
      >
        Кликабельный элемент {{ n }}
      </div>
    </UtilityReel>
  `,
});
