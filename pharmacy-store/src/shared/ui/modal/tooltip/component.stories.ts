import type { Meta, StoryFn } from '@storybook/vue3';
import { FormButton } from '@/shared/ui/form/button';
import { ModalTooltip } from '@/shared/ui/modal/tooltip/index';

/**
 * import { ModalTooltip } from '@/shared/ui/catalog/tooltip';
 */
export default {
  title: 'Shared / Modal / Tooltip',
  component: ModalTooltip,
  tags: ['autodocs'],
  argTypes: {},
  args: {
    // default value
    text: 'Для покупи со скидкой перейдите в карточку товара',
  },
} satisfies Meta<typeof ModalTooltip>;

export const Tooltip: StoryFn<typeof ModalTooltip> = (args) => ({
  components: { ModalTooltip, FormButton },
  setup() {
    return {
      args,
    };
  },
  template: `<div>
    <ModalTooltip v-bind="args">
      <FormButton>Hover on me</FormButton>
    </ModalTooltip>
  </div>`,
});
