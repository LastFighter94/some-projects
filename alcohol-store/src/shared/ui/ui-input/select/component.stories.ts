import type { Meta, StoryFn } from '@storybook/vue3';
import { UiSelect } from '~/shared/ui/ui-input/select/index.ts';

interface UiSelectProps {
  modelValue: string | number;
  options: { label: string; value: string | number }[];
}

const meta: Meta<UiSelectProps> = {
  title: 'UI / Input / UiSelect',
  component: UiSelect,
  tags: ['autodocs'],
  argTypes: {
    modelValue: {
      control: { type: 'text' },
      description: 'Выбранное значение (v-model)',
      table: {
        type: { summary: 'string | number' },
      },
    },
    options: {
      control: { type: 'object' },
      description: 'Список опций для селекта',
      table: {
        type: { summary: 'Array<{ label: string; value: string | number }>' },
      },
    },
  },
  args: {
    modelValue: '',
    options: [
      { label: 'Опция 1', value: '1' },
      { label: 'Опция 2', value: '2' },
      { label: 'Опция 3', value: '3' },
    ],
  },
};

export default meta;

const Template: StoryFn<typeof UiSelect> = (args) => ({
  components: { UiSelect },
  setup() {
    return { args };
  },
  template: '<UiSelect v-bind="args" v-model="args.modelValue" />',
});

// Экспортируем готовую историю с дефолтным состоянием
export const Default = Template.bind({});
Default.args = {
  // args берутся из meta.args, можно добавить дополнительно, если нужно
};
