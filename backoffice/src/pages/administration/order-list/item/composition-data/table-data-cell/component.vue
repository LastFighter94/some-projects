<template>
  <div
    :class="b({
      'is-deleted': row.isDeleted,
    })">
    <span v-if="oldValue" :class="b('old-value')">{{ oldValue }}</span>
    <span>{{ row[field] }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { useStyle } from '@/utils/style';

const props = defineProps({
  row: {
    type: Object as PropType<any>,
    default: () => ({}),
  },

  field: {
    type: String,
    default: '',
  },
});

const { b } = useStyle('table-data-cell');

const oldValue = computed(() => {
  const key = String(props.field).charAt(0).toUpperCase() + String(props.field).slice(1);

  return props.row[`old${key}`];
});

</script>

<style scoped lang="scss">
.table-data-cell {
  &__old-value {
    @include font12;

    color: color('accent-yellow');
    margin-right: 4px;
    text-decoration-line: line-through;
  }

  &--is-deleted {
    color: color('secondary-gray-3');
    text-decoration-line: line-through;
  }
}
</style>
