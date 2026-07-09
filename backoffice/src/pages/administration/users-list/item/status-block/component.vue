<template>
  <uiChip
    v-if="row"
    :label="row.active ? $t('page.users-list.active') : $t('page.users-list.nonActive')"
    :color="styles.color"
    :bg-color="styles.bgColor"
  />
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { uiChip } from '@/components/ui/chip';
import { UserDto } from '@/api/generated/auth';

const props = defineProps({
  row: {
    type: Object as PropType<UserDto>,
    default: null,
  },
});

const styles = computed(() => {
  const color = props.row?.active ? '--color-secondary-green' : '--color-primary-black';
  const bgColor = props.row?.active ? '--color-tertiary-green' : '--color-secondary-gray-1';

  return {
    color,
    bgColor,
  };
});
</script>

<style scoped lang="scss">
</style>
