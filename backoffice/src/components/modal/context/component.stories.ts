import type { Meta, StoryFn } from '@storybook/vue3';
import { modalContext } from '@/components/modal/context/index.ts';
import { formButton } from '@/components/form/button';

/**
 * import { modalContext } from '@/components/modal/context';
 */
export default {
  title: 'Components / Modal / Context',
  component: modalContext,
  tags: ['autodocs'],
  argTypes: {
  },
  args: { // default value
  },
} satisfies Meta<typeof modalContext>;

export const Context: StoryFn<typeof modalContext> = (args) => ({
  components: { modalContext, formButton },
  setup() {
    return {
      args,
    };
  },
  template: `<div>
    <modalContext v-bind="args">
      <template v-slot="{ close }">
        slot data
        <br />
        <formButton block @click="close">Inner button</formButton>
      </template>
    </modalContext>
    <br/>
    <br/>
    <br/>
    <br/>
  </div>`,
});
