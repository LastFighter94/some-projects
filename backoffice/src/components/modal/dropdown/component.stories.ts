import type { Meta, StoryFn } from '@storybook/vue3';
import { modalDropdown } from '@/components/modal/dropdown/index.ts';
import { formButton } from '@/components/form/button';
import { formInput } from '@/components/form/input';

/**
 * import { modalDropdown } from '@/components/dropdown/context';
 */
export default {
  title: 'Components / Modal / DropDown',
  component: modalDropdown,
  tags: ['autodocs'],
  argTypes: {
  },
  args: { // default value
  },
} satisfies Meta<typeof modalDropdown>;

export const DropDown: StoryFn<typeof modalDropdown> = (args) => ({
  components: { modalDropdown, formButton, formInput },
  setup() {
    return {
      args,
    };
  },
  template: `<div>
    <modalDropdown v-bind="args">
      <div>
        <formButton>Toggle dropdown</formButton>
      </div>
      <template #popper="{ close }">
        slot data
        <br />
        <formButton block @click="close">Inner button close</formButton>
      </template>
    </modalDropdown>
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
