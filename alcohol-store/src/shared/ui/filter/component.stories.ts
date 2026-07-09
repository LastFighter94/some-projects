import type { Meta, StoryFn } from '@storybook/vue3';
import { UiFilter } from '~/shared/ui/filter/index';

export default {
  title: 'Shared/Ui/Filter',
  component: UiFilter,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Текст внутри фильтра',
    },
    clear: {
      control: 'boolean',
      description: 'Показывает иконку удаления (крестик)',
    },
    count: {
      control: 'text',
      description: 'Количество в скобках',
    },
  },
} satisfies Meta<typeof UiFilter>;

const Template: StoryFn<typeof UiFilter> = (args) => ({
  components: { UiFilter },
  setup() {
    return { args };
  },
  template: `<UiFilter v-bind="args" />`,
});

export const Default = Template.bind({});
Default.args = {
  label: '10 000',
  clear: false,
  count: '',
};

export const WithClear = Template.bind({});
WithClear.args = {
  label: '15 000',
  clear: true,
  count: '',
};

export const WithClearAndCount = Template.bind({});
WithClearAndCount.args = {
  label: '20 000',
  clear: true,
  count: '5',
};
