import type { Meta, StoryFn } from '@storybook/vue3';
import { uiTooltip } from '@/components/ui/tooltip/index.ts';
import { formButton } from '@/components/form/button';

/**
 * import { uiTooltip } from '@/components/ui/tooltip';
 */
export default {
  title: 'Components / Ui / Tooltip',
  component: uiTooltip,
  tags: ['autodocs'],
  argTypes: {
  },
  args: { // default value
  },
} satisfies Meta<typeof uiTooltip>;

export const Tooltip: StoryFn<typeof uiTooltip> = (args) => ({
  components: { uiTooltip, formButton },
  setup() {
    return {
      args,
    };
  },
  template: `<div>
    <uiTooltip v-bind="args">
      <div>
        hello world
      </div>
    </uiTooltip>
    <br/>
    <br/>
    <br/>
    <br/>
  </div>`,
});
