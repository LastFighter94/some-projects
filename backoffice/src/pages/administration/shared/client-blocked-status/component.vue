<template>
  <uiChip
    :label="label"
    :color="row.blocked ? '--color-secondary-green' : '--color-secondary-gray-4'"
    :bg-color="row.blocked ? '--color-tertiary-green' : '--color-secondary-gray-1'"
  />
</template>

<script setup lang="ts">
import { computed, PropType } from 'vue';
import { uiChip } from '@/components/ui/chip';
import { UserAdminDto } from '@/api/generated/userAuth';

const props = defineProps({
  row: {
    type: Object as PropType<UserAdminDto>,
    default: null,
  },
});

const label = computed(() => ((props.row?.blocked ?? false) ? 'да' : 'нет'));
</script>
