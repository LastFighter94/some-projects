<template>
  <div class="flex row align-center q-gutter-x-md">
    <!-- SEARCH -->
    <div v-if="!noSearch" class="col" style="max-width: 250px">
      <ser-input v-model="searchValue" dense placeholder="Найти" debounce="250">
        <template v-slot:prepend>
          <SvgSearch />
        </template>
        <template v-slot:append>
          <q-icon
            v-if="searchValue"
            name="close"
            class="cursor-pointer"
            @click="searchValue = ''"
          ></q-icon>
        </template>
      </ser-input>
    </div>
    <slot> </slot>

    <q-btn
      v-if="!noClear"
      flat
      dense
      class="q-py-sm q-px-md"
      color="tertiary"
      size="12px"
      iconRight="replay"
      @click="$emit('clear')"
    >
      <q-tooltip class="bg-navbar text-weight-semibold"> Сбросить </q-tooltip>
    </q-btn>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const emit = defineEmits(['update:searchText', 'update:filters', 'clear']);

const props = withDefaults(
  defineProps<{
    searchText: string;
    noSearch?: boolean;
    noClear?: boolean;
  }>(),
  {
    searchText: '',
  },
);

const searchValue = computed({
  get: () => props.searchText,
  set: (value: string) => emit('update:searchText', value),
});
</script>

<style scoped lang="scss"></style>
