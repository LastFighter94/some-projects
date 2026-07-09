import { ref } from 'vue';
import type { Meta, StoryFn } from '@storybook/vue3';
import { modalConfirm } from '@/components/modal/confirm/index.ts';
import { formButton } from '@/components/form/button';
import { FormButtonColors } from '@/components/form/button/model.ts';

/**
 * import { modalConfirm } from '@/components/modal/confirm';
 */
export default {
  title: 'Components / Modal / Confirm',
  component: modalConfirm,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    actionButtonColor: { control: 'select', options: Object.values(FormButtonColors) },
  },
  args: { // default value
    actionButtonColor: FormButtonColors.blue,
  },
} satisfies Meta<typeof modalConfirm>;

export const Confirm: StoryFn<typeof modalConfirm> = (args) => ({
  components: { modalConfirm, formButton },
  setup() {
    const isOpen = ref(false);

    return {
      isOpen,
      args,
    };
  },
  template: `<div>
  <formButton @click="isOpen = !isOpen">Open confirm modal</formButton>
    <modalConfirm v-bind="args" v-model:visible="isOpen" />
  </div>`,
});
