<template>
  <ser-input :model-value="selectedUserNames" label="Пользователи" readonly>
    <q-popup-proxy
      ref="refPopup"
      self="top middle"
      anchor="top middle"
      transition-show="scale"
      transition-hide="scale"
      @before-show="setFocus"
    >
      <div ref="refSearchInput" class="q-px-md q-pt-md">
        <ser-input v-model="search" placeholder="Поиск" dense debounce="250" />
      </div>

      <div class="q-px-sm q-py-md">
        <q-scroll-area :style="`width: 300px; height: ${menuHeight}px`">
          <q-list dense padding class="rounded-borders q-mt-auto">
            <q-item
              v-for="item in userOptions"
              :key="item.value"
              clickable
              v-ripple
              @click="onSelectUser(item)"
              :active="isSelected(item)"
            >
              <q-item-section :class="{ 'selected-item': isSelected(item) }">
                {{ item.label }}
              </q-item-section>
            </q-item>
            <q-item v-if="userOptions.length === 0">
              <q-item-section class="text-grey text-center">
                не найден
              </q-item-section>
            </q-item>
          </q-list>
        </q-scroll-area>
      </div>
    </q-popup-proxy>
  </ser-input>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';

const emit = defineEmits(['update:model-value']);

const props = defineProps<{
  modelValue: Array<{ label: string; value: string }> | null;
  allOptions: { label: string; value: string }[];
}>();

const refSearchInput = ref();
const refPopup = ref();
const search = ref('');

const selectedUsers = ref<Array<{ label: string; value: string }>>(
  props.modelValue || [],
);

const selectedUserNames = computed(() =>
  selectedUsers.value.length > 0
    ? selectedUsers.value.map((user) => user.label).join(', ')
    : '',
);

const userOptions = computed(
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
  const lineCount = userOptions.value?.length || 1;
  return Math.min(lineCount * lineSize + offset, maxHeight);
});

function setFocus() {
  search.value = '';
  setTimeout(() => {
    refSearchInput.value?.querySelector('input')?.focus();
  }, 300);
}

function onSelectUser(selectedOption: { label: string; value: string }) {
  const index = selectedUsers.value.findIndex(
    (user) => user.value === selectedOption.value,
  );

  if (index === -1) {
    selectedUsers.value.push(selectedOption);
  } else {
    selectedUsers.value.splice(index, 1);
  }

  emit('update:model-value', selectedUsers.value);
  refPopup.value?.hide();
}

function isSelected(item: { label: string; value: string }) {
  return selectedUsers.value.some((user) => user.value === item.value);
}
</script>

<style lang="scss">
.selected-item {
  background-color: $accent;
  font-weight: bold;
  border-radius: 4px;
  color: $white;
  padding: 4px;
}
</style>
