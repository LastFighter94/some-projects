import type { Meta, StoryFn } from '@storybook/vue3';
import { UiCheckbox } from './index';

export default {
  title: 'Shared / Ui / Checkbox',
  component: UiCheckbox,
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'boolean',
      description: 'v-model: Состояние чекбокса (включен/выключен)',
    },
    name: {
      control: 'text',
      description: 'Атрибут name для input',
    },
    label: {
      control: 'text',
      description: 'Подпись чекбокса',
    },
    isMinus: {
      control: 'boolean',
      description: 'Отображать минус вместо галочки',
    },
    disabled: {
      control: 'boolean',
      description: 'Задисейблить чекбокс',
    },
    rounded: {
      control: 'boolean',
      description: 'Скруглённый чекбокс',
    },
  },
  args: {
    value: false,
    label: 'Мой чекбокс',
    isMinus: false,
    disabled: false,
    rounded: false,
  },
} satisfies Meta<typeof UiCheckbox>;

export const Default: StoryFn<typeof UiCheckbox> = (args) => ({
  components: { UiCheckbox },
  setup() {
    return { args };
  },
  template: '<UiCheckbox v-bind="args" />',
});

export const Rounded: StoryFn<typeof UiCheckbox> = (args) => ({
  components: { UiCheckbox },
  setup() {
    return { args };
  },
  template: '<UiCheckbox v-bind="args" rounded />',
});

export const DisabledChecked: StoryFn<typeof UiCheckbox> = (args) => ({
  components: { UiCheckbox },
  setup() {
    return { args };
  },
  template: '<UiCheckbox v-bind="args" :value="true" disabled />',
});

export const WithMinus: StoryFn<typeof UiCheckbox> = (args) => ({
  components: { UiCheckbox },
  setup() {
    return { args };
  },
  template: '<UiCheckbox v-bind="args" :value="true" isMinus />',
});
