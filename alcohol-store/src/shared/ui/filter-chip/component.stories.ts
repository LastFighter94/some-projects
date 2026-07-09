import type { Meta, StoryFn } from '@storybook/vue3';
import { UiFilterChips } from '~/shared/ui/filter-chip/index';

export default {
  title: 'Shared/Ui/FilterChip',
  component: UiFilterChips,
  argTypes: {
    variant: {
      control: 'select',
      options: ['filter', 'filter-with-remove', 'remove-all'],
    },
    label: { control: 'text' },
    count: { control: 'text' },
    clear: { control: 'boolean' },
    onToggleChip: { action: 'onToggleChip' },
  },
} as Meta<typeof UiFilterChips>;

const Template: StoryFn<typeof UiFilterChips> = (args) => ({
  components: { UiFilterChips },
  setup() {
    return { args };
  },
  template: `<UiFilterChips v-bind="args" @onToggleChip="args.onToggleChip" />`,
});

export const Filter = Template.bind({});
Filter.args = {
  variant: 'filter',
  label: 'filter',
  count: '',
  clear: false,
};

export const WithClearIcon = Template.bind({});
WithClearIcon.args = {
  variant: 'filter-with-remove',
  label: 'Категория',
  count: '5',
  clear: true,
};

export const RemoveAll = Template.bind({});
RemoveAll.args = {
  variant: 'remove-all',
  label: 'Сбросить все',
};
