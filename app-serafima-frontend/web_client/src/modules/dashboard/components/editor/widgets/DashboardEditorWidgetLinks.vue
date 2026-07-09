<template>
  <q-icon
    name="topic"
    :color="links?.length ? 'accent' : 'grey-5'"
    class="material-icons-outlined cursor-pointer"
    size="24px"
  >
    <q-tooltip>{{ 'Таблица ссылкок' }}</q-tooltip>
  </q-icon>
  <q-popup-edit
    v-model="links"
    cover
    buttons
    style="width: 600px"
    class="q-pt-lg q-pr-lg q-pl-lg"
    v-slot="scope"
  >
    <DashboardEditorBuilderTable
      v-model="scope.value"
      :rows="scope.value"
      :columns="columns"
      title="Виджет ссылок"
      row-key="url"
      hide-visibility-btn
      hide-override-btn
      @add="scope.value.push({ name: '', url: '' })"
    >
      <template v-slot:header-actions>
        <q-btn
          dense
          flat
          color="accent"
          icon="add"
          label="Добавить"
          size="11px"
          @click="scope.value.push({ name: '', url: '' })"
        />
      </template>
      <template v-slot:row-actions="{ props }">
        <q-btn
          dense
          unelevated
          size="xs"
          class="q-ml-sm q-mr-xs"
          color="negative"
          icon="remove"
          @click="handleDelete(scope.value, props.rowIndex)"
        />
      </template>
    </DashboardEditorBuilderTable>
  </q-popup-edit>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { createColumns } from 'src/components/editor/editorHelper';

const emit = defineEmits(['update:model-value']);

const props = defineProps<{
  modelValue: { links: Array<{ name?: string; url?: string; tab?: string }> };
}>();

const columns = computed(() =>
  createColumns({
    actions: { type: 'actions' },
    name: { label: 'Заголовок' },
    url: { label: 'URL' },
    tab: { label: 'Таб ID' },
  }),
);

const links = computed({
  get: () => props.modelValue.links ?? [],
  set: (val) => emit('update:model-value', { links: val }),
});

async function handleDelete(rows: unknown[], index: number) {
  if (index > -1) {
    rows.splice(index, 1);
  }
}
</script>
