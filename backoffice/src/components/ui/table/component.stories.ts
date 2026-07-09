import type { Meta, StoryFn } from '@storybook/vue3';
import { ref } from 'vue';
import { uiTable } from '@/components/ui/table/index.ts';
import type { UiTableColumn, UiTableRow } from '@/components/ui/table/model.ts';

const columns: Array<UiTableColumn> = [
  { label: 'ID', field: 'id' },
  { label: 'Блюдо', field: 'name' },
  { label: 'Цена', field: 'price' },
];

const rows: Array<UiTableRow> = [
  { id: 1, name: 'Паштет c курагой', price: '200₽' },
  { id: 2, name: 'Летний салат с соусом и сыром', price: '300₽' },
  { id: 3, name: 'Томатный суп где только томаты', price: '500₽' },
];

/**
 * import { uiTable } from '@/components/ui/table';
 */
export default {
  title: 'Components / Ui / Table',
  component: uiTable,
  tags: ['autodocs'],
  argTypes: {
    showContextMenu: { control: 'boolean' },
  },
  args: {
    columns,
    rows,
    canCustomize: true,
    showContextMenu: true,
  },
} satisfies Meta<typeof uiTable>;

export const Table: StoryFn<typeof uiTable> = (args) => ({
  components: { uiTable },
  setup() {
    const value = ref('');
    const selectedRows = ref([]);

    return { args, value, selectedRows };
  },
  template: `<div>
    Выбранные строки чекбоксом {{ selectedRows }}
    <br/>
    <br/>
    <uiTable v-bind="args" v-model:selectedRows="selectedRows" can-select-row />
    <br />
    <br />
    <br />

    <h3>Через слот</h3>
    <uiTable :columns="args.columns" :rows="args.rows" show-context-menu can-customize>
      <template #body="{ row }">
        <div> {{ row.id }}</div>
        <div> {{ row.name }}</div>
        <div> {{ row.price }}</div>
      </template>
    </uiTable>
  </div>`,
});
