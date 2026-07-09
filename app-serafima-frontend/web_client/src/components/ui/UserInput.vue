<template>
  <div v-if="props.searchInput" :style="props.inputContainerStyle">
    <q-input
      v-model:model-value="searchValue"
      color="accent"
      class="search-input row items-center justify-center"
      outlined
      dense
      :style="props.style"
      :placeholder="props.placeholder"
    >
      <template v-if="props.withIcon" v-slot:prepend>
        <SvgSearch />
      </template>
    </q-input>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const emit = defineEmits(['create', 'update:model-value']);

const props = withDefaults(
  defineProps<{
    modelValue: string;
    searchInput: boolean;
    style?: string;
    inputContainerStyle?: string;
    withIcon?: boolean;
    placeholder?: string;
  }>(),
  {
    style: '',
    inputContainerStyle: '',
  },
);

const searchValue = computed({
  get: () => props.modelValue,
  set: (value: string) => emit('update:model-value', value),
});

// если вдруг понадобиться изменить цвет текста
const inputColor = '#6C869E';
</script>

<style lang="scss">
.search-input {
  height: 40px;
  gap: 5px;

  .q-field__native {
    color: v-bind(inputColor);
  }
}
</style>
