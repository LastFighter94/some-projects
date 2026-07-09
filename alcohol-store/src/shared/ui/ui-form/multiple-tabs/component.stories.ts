import type { Meta, StoryFn } from '@storybook/vue3';
import { ref, watch } from 'vue';
import { UiMultipleTabs } from '~/shared/ui/ui-form/multiple-tabs/index.ts';

const meta: Meta = {
  title: 'UI / Form / UiMultipleTabs',
  component: UiMultipleTabs,
  tags: ['autodocs'],
  argTypes: {
    tabs: {
      control: { type: 'object' },
      description: 'Массив табов — строки с текстом или ключи иконок',
    },
    usualText: {
      control: 'boolean',
      description: 'Отображать текст или иконки',
    },
    activeTabIndices: {
      control: { type: 'object' },
      description: 'Массив индексов активных вкладок',
    },
  },
  args: {
    tabs: ['e1', 'e2', 'e3'],
    usualText: true,
    activeTabIndices: [0],
  },
};

export default meta;

const Template: StoryFn = (args) => ({
  components: { UiMultipleTabs },
  setup() {
    const activeIndices = ref([...args.activeTabIndices]);

    watch(
      () => args.activeTabIndices,
      (newVal) => {
        if (JSON.stringify(newVal) !== JSON.stringify(activeIndices.value)) {
          activeIndices.value = [...newVal];
        }
      },
    );

    // Чтобы получить выбранные значения по их индексам:
    const selectedValues = computed(() =>
      activeIndices.value
        .map((i) => args.tabs[i])
        .filter((v) => v !== undefined),
    );

    return { args, activeIndices, selectedValues };
  },
  template: `
    <div>
    <UiMultipleTabs v-bind="args" v-model:activeTabIndices="activeIndices" />
    <p>Выбранные табы (индексы): {{ activeIndices }}</p>
    <p>Выбранные табы (значения): {{ selectedValues }}</p>
    </div>
  `,
});

export const TextTabs = Template.bind({});
TextTabs.args = {
  tabs: ['e1', 'e2', 'e3'],
  usualText: true,
  activeTabIndices: [0, 2],
};

export const IconTabs = Template.bind({});
IconTabs.args = {
  tabs: ['svgPlus', 'svgMinus', 'like'],
  usualText: false,
  activeTabIndices: [1],
};
