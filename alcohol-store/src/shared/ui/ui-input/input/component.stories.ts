import type { Meta, StoryFn } from '@storybook/vue3';
import { UiInput } from '~/shared/ui/ui-input/input/index.ts';

const meta: Meta<typeof UiInput> = {
  title: 'UI / Input / UiInput',
  component: UiInput,
  tags: ['autodocs'],
  args: {
    modelValue: '',
    label: 'Input Label',
    placeholder: 'Enter value',
    inputType: 'text', // 'text' | 'number' | 'password'
    error: '',
    success: false,
    successText: 'Success!',
    preset: false,
    autocomplete: 'off',
    width: '296px',
    height: '50px',
  },
  argTypes: {
    modelValue: { control: 'text' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    inputType: {
      control: { type: 'select' },
      options: ['text', 'password', 'number', 'phone'],
    },
    error: { control: 'text' },
    success: { control: 'boolean' },
    successText: { control: 'text' },
    preset: { control: 'boolean' },
    autocomplete: { control: 'text' },
    width: { control: 'text' },
    height: { control: 'text' },
  },
};

export default meta;

const Template: StoryFn<typeof UiInput> = (args) => ({
  components: { UiInput },
  setup() {
    return { args };
  },
  template: `<UiInput v-bind="args" />`,
});

export const Default = Template.bind({});
Default.args = {};

export const TextInput = Template.bind({});
TextInput.args = {
  label: 'Text Input',
  placeholder: 'Type your name',
  inputType: 'text',
};

export const Password = Template.bind({});
Password.args = {
  label: 'Password',
  placeholder: 'Enter your password',
  inputType: 'password',
};

export const Number = Template.bind({});
Number.args = {
  label: 'Phone',
  placeholder: '+7 (___) ___-__-__',
  inputType: 'number',
};

export const WithError = Template.bind({});
WithError.args = {
  label: 'Error example',
  inputType: 'text',
  error: 'Something went wrong',
};

export const WithSuccess = Template.bind({});
WithSuccess.args = {
  label: 'Success example',
  inputType: 'text',
  success: true,
  successText: 'All good!',
  modelValue: 'Some value',
};

export const PresetValue = Template.bind({});
PresetValue.args = {
  label: 'Preset example',
  inputType: 'text',
  preset: true,
  modelValue: 'Preset data',
};
