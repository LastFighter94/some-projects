import { ref } from 'vue';
import type { Meta, StoryFn } from '@storybook/vue3';
import { formInput } from '@/components/form/input/index.ts';
import { FormInputTypes, FormInputViews } from '@/components/form/input/model.ts';

/**
 * import { formInput } from '@/components/form/input';
 */
export default {
  title: 'Components / Form / Input',
  component: formInput,
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'text' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    errorMessage: { control: 'text' },
    disabled: { control: 'boolean' },
    icon: { control: 'text' },
    mask: { control: 'text' },
    view: { control: 'select', options: Object.values(FormInputViews) },
    type: { control: 'select', options: Object.values(FormInputTypes) },
  },
  args: { // default value
    label: 'Label',
    placeholder: 'Enter Text Here...',
    type: FormInputTypes.default,
    view: FormInputViews.primary,
  },
} satisfies Meta<typeof formInput>;

export const DefaultInput: StoryFn<typeof formInput> = (args) => ({
  components: { formInput },
  setup() {
    const value = ref('');

    return {
      args,
      value,
    };
  },
  template: '<formInput v-bind="args" v-model:value="value" />',
});

export const AllVariantsInput: StoryFn<typeof formInput> = (args) => ({
  components: { formInput },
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
                    <formInput v-model:value="value" label="Custom Label"/>
                  </td>
                </tr>
                <tr>
                  <th>
                    placeholder
                  </th>
                  <td style="width: 300px;">
                    <formInput v-model:value="value" placeholder="Custom placeholder"/>
                  </td>
                </tr>
                <tr>
                  <th>
                    error-message
                  </th>
                  <td style="width: 300px;">
                    <formInput v-model:value="value" label="Label" error-message="Введенный адрес почты или логин не соответствуют нашим записям."/>
                  </td>
                </tr>
                <tr>
                  <th>
                    with icon
                  </th>
                  <td style="width: 300px;">
                    <formInput v-model:value="value" label="Label" icon="user-circle"/>
                  </td>
                </tr>
                <tr>
                  <th>
                    icon search
                  </th>
                  <td style="width: 300px;">
                    <formInput v-model:value="value" placeholder="Поиск..." icon="search" />
                  </td>
                </tr>
                <tr>
                  <th>
                    type password
                  </th>
                  <td style="width: 300px;">
                    <formInput v-model:value="value2" type="password" />
                  </td>
                </tr>
                <tr>
                  <th>
                    mask phone
                  </th>
                  <td style="width: 300px;">
                    <formInput v-model:value="value" mask="phone" placeholder="Enter phone..." />
                  </td>
                </tr>
                <tr>
                  <th>
                    mask date
                  </th>
                  <td style="width: 300px;">
                    <formInput v-model:value="value2" mask="date" />
                  </td>
                </tr>
                <tr>
                  <th>
                    disabled
                  </th>
                  <td style="width: 300px;">
                    <formInput label="Label" :disabled="true"/>
                  </td>
                </tr>
                <tr>
                  <th>
                    required
                  </th>
                  <td style="width: 300px;">
                    <formInput label="Label" :rules="['required']"/>
                  </td>
                </tr>
                <tr>
                  <th>
                    tooltip
                  </th>
                  <td style="width: 300px;">
                    <formInput label="Label" tooltip-text="Tooltip Text"/>
                  </td>
                </tr>
              </table>
          </div>
        `,
});
