import type { Meta, StoryFn } from '@storybook/vue3';
import { FormButton } from '@/shared/ui/form/button';
import {
  ModalDropdown,
  ModalDropDownPlacements,
  ModalDropDownThemes,
} from '@/shared/ui/modal/dropdown/index.ts';

/**
 * import { ModalDropdown } from '@/shared/ui/catalog/accordion';
 */
export default {
  title: 'Shared / Modal / Dropdown',
  component: ModalDropdown,
  tags: ['autodocs'],
  argTypes: {
    theme: { control: 'select', options: ModalDropDownThemes },
    placement: { control: 'select', options: ModalDropDownPlacements },
    component: { control: 'select', options: ['accordion', 'menu'] },
  },
  args: {
    // default value
    theme: 'primary',
    placement: 'bottom',
  },
} satisfies Meta<typeof ModalDropdown>;

export const DropDown: StoryFn<typeof ModalDropdown> = (args) => ({
  components: { ModalDropdown, FormButton },
  setup() {
    return {
      args,
    };
  },
  template: `<div>
    <ModalDropdown v-bind="args">
      <div>
        <FormButton>Toggle dropdown</FormButton>
      </div>
      <template #popper="{ close }">
        <div style="padding: 20px">
          slot data
          <br />
          <br />
          <FormButton block @click="close">close</FormButton>
        </div>
      </template>
    </ModalDropdown>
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
