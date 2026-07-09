<template>
  <q-spinner v-if="isLoading" color="accent" size="3em" />
  <div v-if="!isLoading">
    <div
      v-if="selected"
      class="cursor-pointer q-mt-md"
      style="width: 400px"
      @click="onRemove"
    >
      <q-btn dense flat no-caps class="full-width" color="tertiary">
        <div class="column items-center">
          <div class="text-secondary text-center text-h7">
            {{ selected.label }}
          </div>
          <div class="text-accent text-center text-caption">
            {{ selected.value }}
          </div>
        </div>
      </q-btn>
    </div>

    <div v-else style="width: 400px">
      <div class="q-my-md text-tertiary text-center text-h7">
        Значение не выбрано
      </div>
      <q-input
        autofocus
        v-model="search"
        dense
        color="accent"
        outlined
        label="Поиск"
        debounce="300"
        class="q-mb-sm"
      >
        <template #append>
          <q-icon name="search" />
        </template>
      </q-input>

      <q-list v-if="filteredOptions.length > 0">
        <q-chip
          v-for="option in limitedOptions"
          :key="option.value"
          class="q-mb-xs overflow-hidden"
          style="font-size: 12px"
          clickable
          @click="onOptionClick(option)"
        >
          <q-tooltip :delay="700">
            {{ option.value }}
            <br />
            {{ option.label }}
          </q-tooltip>
          {{ option.label }}
        </q-chip>

        <div
          v-if="showMoreMessage"
          class="q-mt-sm text-tertiary text-center text-caption q-my-sm"
        >
          Показано {{ limit }} из {{ filteredOptions.length }} результатов.
          Уточните запрос, чтобы увидеть больше.
        </div>
      </q-list>

      <div
        v-else-if="search.length >= 2"
        class="q-mt-sm text-tertiary text-center text-caption"
      >
        Ничего не найдено.
      </div>
      <div
        v-else-if="!search.length"
        class="q-mt-sm text-tertiary text-center text-caption"
      >
        Введите первые символы права или его описания.
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue';
import {
  usePermissions,
  permissionsOptions,
} from 'src/modules/dashboard/helpers/usePermissions';

const emit = defineEmits(['update:modelValue']);

const props = defineProps<{
  modelValue?: string | null;
}>();

const selected = ref();
const search = ref('');
const limit = 15;
const isLoading = ref(true);

const filteredOptions = computed(() => {
  if (search.value.length < 2) return [];
  return permissionsOptions.value.filter(
    (option) =>
      option.label.toLowerCase().includes(search.value.toLowerCase()) ||
      option.value.toLowerCase().includes(search.value.toLowerCase()),
  );
});

const limitedOptions = computed(() => filteredOptions.value.slice(0, limit));
const showMoreMessage = computed(() => filteredOptions.value.length > limit);

const onOptionClick = (option: { value: string; label: string }) => {
  selected.value = option;
  emit('update:modelValue', option.value);
};

function onRemove() {
  selected.value = null;
  emit('update:modelValue', '');

  search.value = '';
}

async function fetchData() {
  await usePermissions();
  isLoading.value = false;
  selected.value = permissionsOptions.value.find(
    (option) => option.value === props.modelValue,
  );
}

onMounted(fetchData);
</script>

<style scoped lang="scss"></style>
