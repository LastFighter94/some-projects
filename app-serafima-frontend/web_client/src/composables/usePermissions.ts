import { useStore } from 'src/stores/useStore';

export const usePermissions = () => {
  const { userStore } = useStore();

  const isUserHasPermission = (value: string) =>
    userStore.permissionsArray.includes(value);

  return {
    isUserHasPermission,
  };
};
