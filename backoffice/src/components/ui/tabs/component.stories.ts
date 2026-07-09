import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { uiTabs } from '@/components/ui/tabs/index.ts';
import { TabItem, TabViews } from '@/components/ui/tabs/model';

const tabs: Array<TabItem> = [
  { label: 'Атрибуты категории', value: '1' },
  { label: 'Основные данные', value: '2' },
  { label: 'Мультимедиа', value: '3' },
  { label: 'Рекомендованные товары', value: '4' },
];

const tabs2: Array<TabItem> = [
  { label: 'Дерево', value: '1' },
  { label: 'Таблица', value: '2' },
];

/**
 * import { uiTabs } from '@/components/ui/tabs/index.ts';
 */
export default {
  title: 'Components / Ui / Tabs',
  component: uiTabs,
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'text' },
  },
} satisfies Meta<typeof uiTabs>;

export const Tabs: StoryFn<typeof uiTabs> = (args) => ({
  components: { uiTabs },
  setup() {
    const value = ref('3');

    return {
      args,
      value,
      tabs,
    };
  },
  template: `
    <div style="color: blue">
      <ui-tabs :tabs="tabs" v-model:value="value" />
    </div>
  `,
});

export const TabsSecondary: StoryFn<typeof uiTabs> = (args) => ({
  components: { uiTabs },
  setup() {
    const value = ref('1');

    return {
      args,
      value,
      tabs2,
      TabViews,
    };
  },
  template: `
    <div>
      <ui-tabs :tabs="tabs2" v-model:value="value" :view="TabViews.secondary" />
    </div>
  `,
});
