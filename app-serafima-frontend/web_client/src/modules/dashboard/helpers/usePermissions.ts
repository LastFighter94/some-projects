import { ref, computed } from 'vue';
import { fetchPermissions } from 'src/api/permissions/api';
import { Permission } from 'src/api/permissions/models';

const permissions = ref<Permission[] | null>(null);

const permissionsOptions = computed(() =>
  permissions.value
    ? permissions.value.map((permission) => ({
        label: permission.name,
        value: permission.codename,
      }))
    : [],
);

const getPermissionsLabel = (codename: string) => {
  const permission = permissions.value?.find((p) => p.codename === codename);
  return permission ? permission.name : '';
};

export async function usePermissions() {
  if (!permissions.value) {
    const { items } = await fetchPermissions();
    permissions.value = items;
  }

  return permissions.value;
}

export { permissions, permissionsOptions, getPermissionsLabel };
