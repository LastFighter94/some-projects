<!-- TODO: вынести это, добавить множественный выбор -->
<template>
  <ser-input
    :model-value="userName"
    label="Ответственный"
    readonly
    required="Необходимо выбрать ответственного"
  >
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

      <div class="q-px-sm q-py-md width-300">
        <q-virtual-scroll
          :items="userOptions"
          dense
          class="rounded-borders q-mt-auto"
          :style="`max-height: ${menuHeight}px`"
        >
          <template v-slot="{ item }">
            <q-item
              :key="item.id"
              clickable
              v-ripple
              dense
              @click="onSelectUser(item)"
            >
              <q-item-section>{{ item.label }}</q-item-section>
            </q-item>
            <!-- Пустое состояние -->
            <q-item v-if="userOptions.length === 0">
              <q-item-section class="text-grey text-center">
                не найден
              </q-item-section>
            </q-item>
          </template>
        </q-virtual-scroll>
      </div>
    </q-popup-proxy>
  </ser-input>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useMainStore } from 'src/stores/mainStore';
import { ResponsibleUser } from 'src/api/responsibleUsers/models';

const emit = defineEmits(['update:model-value']);

const props = defineProps<{
  modelValue: ResponsibleUser | null;
}>();

const mainStore = useMainStore();

const refSearchInput = ref();
const refPopup = ref();
const search = ref('');

const userName = computed(() =>
  props.modelValue?.last_name
    ? `${props.modelValue.last_name} ${props.modelValue.first_name} ${props.modelValue.patronymic}`
    : '',
);

const users = ref<Array<ResponsibleUser>>([]);

const allOptions = computed(
  () =>
    users.value
      ?.filter((el) => !!el.last_name)
      ?.map((el) => ({
        ...el,
        label: `${el.last_name} ${el.first_name} ${el.patronymic}`,
      })) ?? [],
);

const userOptions = computed(
  () =>
    allOptions.value &&
    [...allOptions.value]
      ?.sort((a, b) => a.label.localeCompare(b.label))
      ?.filter((el) =>
        el.label.toLowerCase().includes(search.value.toLowerCase()),
      ),
);

const menuHeight = computed(() => {
  const lineSize = 32;
  const offset = 20;
  const maxHeight = 370;
  const lineCount = userOptions.value?.length || 1; // || 1 для минимальной высоты
  return Math.min(lineCount * lineSize + offset, maxHeight);
});

function setFocus() {
  search.value = '';
  setTimeout(() => {
    refSearchInput.value?.querySelector('input')?.focus();
  }, 300);
}

function onSelectUser(selectedOption: ResponsibleUser) {
  emit('update:model-value', selectedOption);
  refPopup.value?.hide();
}

async function fetchOptions() {
  try {
    await mainStore.loadResponsibleUsers();
    users.value = mainStore.users ?? [];
  } catch (error) {
    users.value = [];
  }
}

onMounted(async () => {
  await fetchOptions();
});
</script>

<style lang="scss">
.width-300 {
  width: 300px;
}
</style>
