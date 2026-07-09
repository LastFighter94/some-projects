import { ref } from 'vue';
import type { Meta, StoryFn } from '@storybook/vue3';
import { modalRightPanel } from '@/components/modal/right-panel/index.ts';
import { formButton } from '@/components/form/button';
import { formInput } from '@/components/form/input';

/**
 * import { modalRightPanel } from '@/components/modal/right-panel/index.ts';
 */
export default {
  title: 'Components / Modal / RightPanel',
  component: modalRightPanel,
  tags: ['autodocs'],
  argTypes: {
  },
  args: { // default value
  },
} satisfies Meta<typeof modalRightPanel>;

export const RightPanel: StoryFn<typeof modalRightPanel> = (args) => ({
  components: { modalRightPanel, formButton, formInput },
  setup() {
    const isOpen = ref(false);

    return {
      args,
      isOpen,
    };
  },
  template: `<div>
    <formButton @click="isOpen = true">
      Open modal right panel
    </formButton>

    <modalRightPanel v-bind="args" v-model:visible="isOpen" title="Modal title">
      <div>
        Modal content
      </div>
    </modalRightPanel>
    <br/>
    <br/>
    <br/>
    <br/>
    <br/>
    <br/>
    <br/>
    <br/>
  </div>`,
});
