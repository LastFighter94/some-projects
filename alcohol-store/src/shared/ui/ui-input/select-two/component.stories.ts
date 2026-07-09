import type { Meta, StoryFn } from '@storybook/vue3';
import { UiSelectTwo } from '~/shared/ui/ui-input/select-two/index.ts';

interface UiSelectTwoProps {
  modelValue: string | number;
  options: { label: string; value: string | number }[];
}

const meta: Meta<UiSelectTwoProps> = {
  title: 'UI / Input / UiSelectTwo',
  component: UiSelectTwo,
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

const Template: StoryFn<typeof UiSelectTwo> = (args) => ({
  components: { UiSelectTwo },
  setup() {
    return { args };
  },
  template: '<UiSelectTwo v-bind="args" v-model="args.modelValue" />',
});

// Экспортируем готовую историю с дефолтным состоянием
export const Default = Template.bind({});
Default.args = {
  // args берутся из meta.args, можно добавить дополнительно, если нужно
};
