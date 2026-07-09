<template>
  <q-select
    v-model="selectedOptions"
    :label="props.label"
    emit-value
    map-options
    multiple
    option-label="label"
    option-value="value"
    hide-dropdown-icon
    popup-content-class="no-popup"
    outlined
    lazy-rules
    color="accent"
    use-chips
    class="q-mb-sm"
    :options="allOptions"
    @remove="onRemove"
  >
    <template v-slot:selected-item="scope">
      <q-chip
        removable
        @remove="onRemove(scope.opt)"
        class="q-mr-sm"
        style="min-width: 100px"
      >
        {{
          scope.opt.label.length > 13
            ? scope.opt.label.slice(0, 10) + '...'
            : scope.opt.label
        }}
        <q-tooltip>{{ scope.opt.label }} - дополнительная информация</q-tooltip>
      </q-chip>
    </template>
    <q-popup-proxy
      ref="refPopup"
      self="top middle"
      anchor="bottom middle"
      transition-show="scale"
      transition-hide="scale"
      @before-show="setFocus"
      :style="props.style"
    >
      <div ref="refSearchInput" class="q-px-md q-pt-md">
        <ser-input v-model="search" placeholder="Поиск" dense debounce="250" />
      </div>

      <div class="q-px-sm q-py-md">
        <q-scroll-area
          :style="`min-width: 300px; width: 100%; height: ${menuHeight}px`"
        >
          <q-list dense padding class="rounded-borders q-mt-auto">
            <q-item
              v-for="item in allOptionsCaseInsensitive"
              :key="item.value"
              clickable
              v-ripple
              @click="onSelectOption(item)"
              :active="isSelected(item)"
            >
              <q-item-section :class="{ 'selected-item': isSelected(item) }">
                {{ item.label }}
              </q-item-section>
            </q-item>
            <q-item v-if="allOptionsCaseInsensitive.length === 0">
              <q-item-section class="text-grey text-center">
                не найден
              </q-item-section>
            </q-item>
          </q-list>
        </q-scroll-area>
      </div>
    </q-popup-proxy>
  </q-select>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

const emit = defineEmits(['update:model-value']);

const props = defineProps<{
  modelValue: Array<{ label: string; value: string }> | null;
  allOptions: { label: string; value: string }[];
  label: string;
  style?: string;
  mutatingArrayDirtyHack?: boolean;
}>();

const refSearchInput = ref();
const refPopup = ref();
const search = ref('');

const allOptions = ref<Array<{ label: string; value: string }>>(
  props.modelValue || [],
);

const selectedOptions = computed({
  get() {
    return allOptions.value.length > 0
      ? allOptions.value.map((option) => option.value)
      : [];
  },
  set(val) {
    // val — это массив выбранных значений (value)
    // Обновляем allOptions.value, например, фильтруем все опции по val
    allOptions.value = props.allOptions.filter((option) =>
      val.includes(option.value),
    );
    emit('update:model-value', allOptions.value);
  },
});

// const selectedOptions = computed(() =>
//   allOptions.value.length > 0
//     ? allOptions.value.map((option) => option.label).join(', ')
//     : '',
// );

const allOptionsCaseInsensitive = computed(
  () =>
    props.allOptions &&
    [...props.allOptions]
      ?.sort((a, b) => a.label.localeCompare(b.label))
      ?.filter((el) =>
        el.label.toLowerCase().includes(search.value.toLowerCase()),
      ),
);

const menuHeight = computed(() => {
  const lineSize = 32;
  const offset = 20;
  const maxHeight = 370;
  const lineCount = allOptionsCaseInsensitive.value?.length || 1;
  return Math.min(lineCount * lineSize + offset, maxHeight);
});

function setFocus() {
  search.value = '';
  setTimeout(() => {
    refSearchInput.value?.querySelector('input')?.focus();
  }, 300);
}

function onSelectOption(selectedOption: { label: string; value: string }) {
  const index = allOptions.value.findIndex(
    (option) => option.value === selectedOption.value,
  );

  if (index === -1) {
    allOptions.value.push(selectedOption);
  } else {
    allOptions.value.splice(index, 1);
  }

  if (props.mutatingArrayDirtyHack) {
    allOptions.value = allOptions.value.filter(
      (option) => option.value !== 'mutating array dirty hack',
    );
  }

  emit('update:model-value', allOptions.value);
}

function isSelected(item: { label: string; value: string }) {
  return allOptions.value.some((option) => option.value === item.value);
}

const onRemove = (i: { index: number; value: string }) => {
  allOptions.value = allOptions.value.filter((v) => i.value !== v.value);

  emit('update:model-value', allOptions.value);
};
</script>

<style lang="scss">
.selected-item {
  background-color: $accent;
  font-weight: bold;
  border-radius: 4px;
  color: $white;
  padding: 4px;
}

.q-chip {
  max-width: 200px;
}

.no-popup {
  display: none !important;
}
</style>
