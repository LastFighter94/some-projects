import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { UiTab } from '@/shared/ui/tab/index';
import { TabOptionsType } from '@/shared/ui/tab/model';

const options = [
  { id: 0, value: 'name1' },
  { id: 1, value: 'name2' },
  { id: 2, value: 'name3' },
  { id: 3, value: 'name4' },
];

/**
 * import { UiTab } from '@/shared/ui/tab/index';
 */
export default {
  title: 'Shared / Ui / Tab',
  // @ts-ignore-next-line
  component: UiTab,
  tags: ['autodocs'],
  argTypes: {},
  args: {
    options,
  },
} satisfies Meta<typeof UiTab>;

export const Tab: StoryFn<typeof UiTab> = (args) => ({
  components: { UiTab },
  setup() {
    const activeTab = ref('name1');

    const onToggleTabItem = ({ value }: TabOptionsType) => {
      activeTab.value = value;
    };
    return {
      args,
      activeTab,
      onToggleTabItem,
    };
  },
  template: `
    <UiTab @on-toggle-item="onToggleTabItem" v-bind="args" />
    <div style="display: flex; gap: 10px; margin-top: 20px">
      <div v-if="activeTab === 'name1'">tab1</div>
      <div v-if="activeTab === 'name2'">tab2</div>
      <div v-if="activeTab === 'name3'">tab3</div>
      <div v-if="activeTab === 'name4'">tab4</div>
    </div>
  `,
});
