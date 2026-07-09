import type { Meta } from '@storybook/vue3';
import { ref } from 'vue';

import { StoryFn } from '@storybook/vue3';
import { FormInput, FormInputSizes } from '@/shared/ui/form/input/index.ts';

const meta = {
  title: 'Shared / Form / Input',
  component: FormInput,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: Object.values(FormInputSizes) },
  },
  args: {
    label: 'My Label',
  },
} satisfies Meta<typeof FormInput>;

export default meta;

export const Default: StoryFn<typeof FormInput> = (args) => ({
  components: { FormInput },
  setup() {
    const value = ref();
    return {
      args,
      value,
    };
  },
  template: '<FormInput v-bind="args" v-model:value="value" />',
});

export const AllVariantsInput: StoryFn<typeof FormInput> = (args) => ({
  components: { FormInput },
  setup() {
    const value = ref('');

    return {
      args,
      value,
      value2: '',
    };
  },
  template: `
          <div>
              <table class="storybook-table">
                <tr>
                  <th>
                    prop
                  </th>
                </tr>
                <tr>
                  <th>
                    label
                  </th>
                  <td style="width: 300px;">
                    <FormInput v-model:value="value2" label="Custom Label"/>
                  </td>
                </tr>
                <tr>
                  <th>
                    placeholder
                  </th>
                  <td style="width: 300px;">
                    <FormInput v-model:value="value2" placeholder="Custom placeholder"/>
                  </td>
                </tr>
                <tr>
                  <th>
                    error-message
                  </th>
                  <td style="width: 300px;">
                    <FormInput v-model:value="value" label="Label" error-message="Введенный адрес почты или логин не соответствуют нашим записям."/>
                  </td>
                </tr>
                <tr>
                  <th>
                    with icon
                  </th>
                  <td style="width: 300px;">
                    <FormInput v-model:value="value" label="Label" icon="user-circle"/>
                  </td>
                </tr>
                <tr>
                  <th>
                    icon search
                  </th>
                  <td style="width: 300px;">
                    <FormInput v-model:value="value" placeholder="Поиск..." search />
                  </td>
                </tr>
                <tr>
                  <th>
                    type password
                  </th>
                  <td style="width: 300px;">
                    <FormInput v-model:value="value2" type="password" />
                  </td>
                </tr>
                <tr>
                  <th>
                    disabled
                  </th>
                  <td style="width: 300px;">
                    <FormInput label="Label" :disabled="true"/>
                  </td>
                </tr>
              </table>
          </div>
        `,
});
