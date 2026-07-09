import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { formDatepicker } from '@/components/form/datepicker/index.ts';

/**
 * import { formDatepicker } from '@/components/form/datepicker';
 */
export default {
  title: 'Components / Form / Datepicker',
  component: formDatepicker,
  tags: ['autodocs'],
  argTypes: {
  },
  args: { // default value
  },
} satisfies Meta<typeof formDatepicker>;

export const Datepicker: StoryFn<typeof formDatepicker> = (args) => ({
  components: { formDatepicker },
  setup() {
    const val = ref(null);
    return {
      args,
      val,
    };
  },
  template: `<div>
    val {{ val }}
    <formDatepicker v-bind="args" v-model:value="val" />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
    <br />
  </div>`,
});
