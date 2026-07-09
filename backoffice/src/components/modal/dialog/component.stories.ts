import { ref } from 'vue';
import type { Meta, StoryFn } from '@storybook/vue3';
import { modalDialog } from '@/components/modal/dialog/index.ts';
import { formButton } from '@/components/form/button';
import { ModalDialogGaps } from '@/components/modal/dialog/model.ts';

/**
 * import { modalDialog } from '@/components/modal/dialog';
 */
export default {
  title: 'Components / Modal / Dialog',
  component: modalDialog,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    gaps: { control: 'select', options: Object.values(ModalDialogGaps) },
  },
  args: { // default value
    title: 'Dialog title',
    gaps: ModalDialogGaps.medium,
  },
} satisfies Meta<typeof modalDialog>;

export const Dialog: StoryFn<typeof modalDialog> = (args) => ({
  components: { modalDialog, formButton },
  setup() {
    const isOpen = ref(false);

    return {
      isOpen,
      args,
    };
  },
  template: `<div>
  <formButton @click="isOpen = !isOpen">Open dialog</formButton>
    <modalDialog v-bind="args" v-model:visible="isOpen">
        <div>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolore eum expedita fuga maiores nostrum. Aperiam dignissimos eos maiores nam natus perspiciatis, quidem quis quo repellat.
        </div>

        <template #footer>
          <formButton @click="isOpen = !isOpen">Close dialog</formButton>
        </template>
    </modalDialog>
  </div>`,
});
