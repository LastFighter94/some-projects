<template>
  <q-icon
    :name="permission ? 'verified_user' : 'shield'"
    :color="permission ? 'accent' : 'grey-5'"
    class="material-icons-outlined cursor-pointer"
    size="18px"
  >
    <q-tooltip v-if="permission">
      {{ getPermissionsLabel(permission) || placeholder }}
    </q-tooltip>
    <q-tooltip v-else-if="placeholder">
      {{ placeholder }}
    </q-tooltip>
  </q-icon>
  <q-popup-edit v-model="permissionValue" cover buttons v-slot="scope">
    <DashboardEditorPermissionSelect v-model="scope.value" />
  </q-popup-edit>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import {
  usePermissions,
  getPermissionsLabel,
} from 'src/modules/dashboard/helpers/usePermissions';

const emit = defineEmits(['update:permission']);

const props = defineProps<{
  permission?: string | null;
  placeholder?: string;
}>();

usePermissions();

const permissionValue = computed({
  get: () => props.permission,
  set: (value) => emit('update:permission', value),
});
</script>

<style scoped lang="scss"></style>
