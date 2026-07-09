import type { Meta, StoryFn } from '@storybook/vue3';
import { UiTabs } from '~/shared/ui/ui-form/tabs/index.ts';

const meta: Meta = {
  title: 'UI / Form / UiTabs',
  component: UiTabs,
  tags: ['autodocs'],
  argTypes: {
    tabs: {
      control: { type: 'object' }, // для массивов
      description: 'Массив табов (строки или ключи иконок)',
    },
    usualText: { control: 'boolean' },
    activeTabIndex: { control: 'number' },
  },
  args: {
    tabs: ['Home', 'Profile', 'Messages'],
    usualText: true,
    activeTabIndex: 0,
  },
};

export default meta;

const Template: StoryFn = (args) => ({
  components: { UiTabs },
  setup() {
    const activeIndex = ref(args.activeTabIndex ?? 0);
    return { args, activeIndex };
  },
  template: `<UiTabs v-bind="args" v-model:activeTabIndex="activeIndex" />`,
});

export const TextTabs = Template.bind({});
TextTabs.args = {
  tabs: ['Home', 'Profile', 'Messages'],
  usualText: true,
  activeTabIndex: 0,
};

export const IconTabs = Template.bind({});
IconTabs.args = {
  tabs: ['svgPlus', 'svgMinus', 'like'],
  usualText: false,
  activeTabIndex: 0,
};
