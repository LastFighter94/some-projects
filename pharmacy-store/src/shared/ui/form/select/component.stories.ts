import { ref } from 'vue';
import type { Meta, StoryFn } from '@storybook/vue3';
import {
  FormSelect,
  FormSelectSize,
  FormSelectView,
} from '@/shared/ui/form/select/index.ts';
import type { FormSelectOption } from '@/shared/ui/form/select/index.ts';

const selectOptions: Array<FormSelectOption> = [
  { label: 'User 1', value: '1' },
  { label: 'User 2', value: '2' },
  { label: 'User 3', value: '3' },
];

/**
 * import { FormSelect } from '@/shared/ui/form/select';
 */
export default {
  title: 'Shared / Form / Select',
  component: FormSelect,
  tags: ['autodocs'],
  argTypes: {
    value: { control: 'text' },
    placeholder: { control: 'text' },
    options: { control: 'select', options: [] },
    size: { control: 'select', options: Object.values(FormSelectSize) },
    view: { control: 'select', options: Object.values(FormSelectView) },
    disabled: { control: 'boolean' },
    searchable: { control: 'boolean' },
    isMultiple: { control: 'boolean' },
  },
  args: {
    // default value
    placeholder: 'Select user...',
  },
} satisfies Meta<typeof FormSelect>;

export const DefaultSelect: StoryFn<typeof FormSelect> = (args) => ({
  components: { FormSelect },
  setup() {
    const value = ref('');
    const value3 = ref('');

    return {
      args,
      value,
      value3,
      options: selectOptions,
    };
  },
  template: `<div>
    <FormSelect
      v-bind="args"
      v-model:value="value"
      :options="options"
    />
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

export const AllVariantsSelect: StoryFn<typeof FormSelect> = (args) => ({
  components: { FormSelect },
  setup() {
    const value = ref('');
    const value3 = ref('3');
    const value4 = ref([]);

    return {
      args,
      value,
      value2: '',
      value3,
      value4,
      options: selectOptions,
      FormSelectSize,
      FormSelectView,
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
                    placeholder
                  </th>
                  <td style="width: 300px;">
                    <FormSelect v-model:value="value2" :options="options" placeholder="Custom placeholder"/>
                  </td>
                </tr>
                <tr>
                  <th>
                    error-message
                  </th>
                  <td style="width: 300px;">
                    <FormSelect v-model:value="value" :options="options" placeholder="Placeholder" error-message="Текст ошибки."/>
                  </td>
                </tr>
                <tr>
                  <th>
                    size=FormSelectSize.medium
                  </th>
                  <td style="width: 300px;">
                    <FormSelect v-model:value="value" :options="options" :size="FormSelectSize.medium" placeholder="Medium size" />
                  </td>
                </tr>
                <tr>
                  <th>
                    size=FormSelectSize.small
                  </th>
                  <td style="width: 300px;">
                    <FormSelect v-model:value="value" :options="options" :size="FormSelectSize.small" placeholder="Small size" />
                  </td>
                </tr>
                <tr>
                  <th>
                    roundBorder
                  </th>
                  <td style="width: 300px;">
                    <FormSelect v-model:value="value" :options="options" :size="FormSelectSize.small" placeholder="Small size" round-border />
                  </td>
                </tr>
                <tr>
                  <th>
                    view=FormSelectView.clean
                  </th>
                  <td style="width: 300px;">
                    <FormSelect v-model:value="value" :options="options" :size="FormSelectSize.small" placeholder="Clean view" :view="FormSelectView.clean" />
                  </td>
                </tr>
                <tr>
                  <th>
                    searchable
                  </th>
                  <td style="width: 300px;">
                    <FormSelect v-model:value="value" :options="options" placeholder="Поиск..." searchable />
                  </td>
                </tr>
                <tr>
                  <th>
                    isMultiple
                  </th>
                  <td style="width: 300px;">
                    <FormSelect v-model:value="value4" :options="options" placeholder="Мульти выбор" is-multiple />
                  </td>
                </tr>
                <tr>
                  <th>
                    isLoading
                  </th>
                  <td style="width: 300px;">
                    <FormSelect v-model:value="value" :options="options" placeholder="My placeholder" is-loading />
                  </td>
                </tr>
                <tr>
                  <th>
                    canClear=true
                    <div style="font-size: 10px">
                      Возможность очистить выбранный элемент
                    </div>
                  </th>
                  <td style="width: 300px;">
                    <FormSelect v-model:value="value3" :options="options" placeholder="My placeholder" :can-clear="true" />
                  </td>
                </tr>
                <tr>
                  <th>
                    dropdownWidth=400
                  </th>
                  <td style="width: 300px;">
                    <FormSelect v-model:value="value3" :options="options" placeholder="My placeholder" :dropdown-width="400" />
                  </td>
                </tr>
                <tr>
                  <th>
                    disabled
                  </th>
                  <td style="width: 300px;">
                    <FormSelect placeholder="Placeholder" :options="options" :disabled="true"/>
                  </td>
                </tr>
                <tr>
                  <th>
                    asyncOptionsComposable
                    <div style="font-size: 10px">
                      Асинхронная подгрузка по скроллу
                      <br>
                      Пример смотреть в backoffice/src/composables/async-data-options
                    </div>
                  </th>
                  <td style="width: 300px;">
                    <FormSelect v-model:value="value" :options="options" placeholder="My placeholder" />
                  </td>
                </tr>
              </table>
          </div>
        `,
});
