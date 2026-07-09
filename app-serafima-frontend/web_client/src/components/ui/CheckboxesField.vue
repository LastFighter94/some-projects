<template>
  <div class="checkbox-options">
    <q-checkbox
      v-for="option in displayedFieldOneValues"
      v-model:model-value="fieldOneValuesSelected"
      :key="option.value"
      :val="option.value"
      color="accent"
      class="filter-checkbox"
    >
      <div class="q-pa-sm">{{ option.label }}</div>
    </q-checkbox>
  </div>
  <template v-if="props.values.length > props.showMoreNumber">
    <div>
      <span class="show-more-btn" @click="toggleShowMore">
        {{ showAll ? 'меньше' : 'больше' }}
      </span>
    </div>
  </template>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const emit = defineEmits(['update:model-value', 'refresh']);

const props = withDefaults(
  defineProps<{
    modelValue: string[];
    values: { label: string; value: string }[];
    showMoreNumber?: number;
  }>(),
  {
    showMoreNumber: 4,
  },
);

const showAll = ref(false);

const fieldOneValuesSelected = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:model-value', value),
});

const displayedFieldOneValues = computed(() =>
  showAll.value ? props.values : props.values.slice(0, props.showMoreNumber),
);

function toggleShowMore() {
  showAll.value = !showAll.value;
}
</script>

<style scoped lang="scss">
.checkbox-options {
  max-height: 260px;
  overflow: auto;
  display: flex;
  flex-direction: column;
}

.show-more-btn {
  line-height: 20px;
  font-weight: 500;
  color: $tertiary;
}
</style>

<style>
.filter-checkbox {
  .q-checkbox__inner {
    width: 20px;
    min-width: 20px;
    height: 20px;
  }

  .q-checkbox__bg {
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
}
</style>
