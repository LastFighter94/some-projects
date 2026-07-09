import type { Meta, StoryFn } from '@storybook/vue3';
import ButtonCount from './component.vue';
import { ButtonCountBgColors } from '~/shared/ui/ui-button/button-count/model.ts';

export default {
  title: 'UI / Button / ButtonCount',
  component: ButtonCount,
  tags: ['autodocs'],
  argTypes: {
    modelValue: { control: { type: 'number' } },
    bgColor: { control: 'select', options: Object.values(ButtonCountBgColors) },
    min: { control: { type: 'number' }, description: 'Минимальное значение' },
    max: { control: { type: 'number' }, description: 'Максимальное значение' },
  },
  args: { modelValue: 0, min: 0, max: 10 },
} satisfies Meta<typeof ButtonCount>;

interface ButtonCountProps {
  modelValue?: number;
  min?: number;
  max?: number;
  bgColor?: string;
}

const Template: StoryFn<typeof ButtonCount> = (
  args: ButtonCountProps,
  { updateArgs },
) => ({
  components: { ButtonCount },
  setup() {
    const value = ref(args.modelValue);
    watch(
      () => args.modelValue,
      (nv) => {
        if (value.value !== nv) value.value = nv;
      },
    );
    function onUpdate(newVal: number) {
      value.value = newVal;
      updateArgs?.({ modelValue: newVal });
    }
    return { args, onUpdate, value };
  },
  template: `
    <ButtonCount v-bind="args" :model-value="value" @update:modelValue="onUpdate" />
  `,
});

export const Default = Template;

export const ButtonCountTest = Template.bind({});
ButtonCountTest.args = { modelValue: 0, min: 0, max: 10 };
