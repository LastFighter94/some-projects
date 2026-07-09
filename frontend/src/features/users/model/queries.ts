import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
  type CreateUserPayload,
  type UpdateUserPayload,
  type User,
  type UsersFilters,
} from "@/entities/user";
import { useNotifyStore } from "@/shared/model/notify.store";
import { getErrorMessage } from "@/shared/lib/get-error-message";

export const usersKey = (filters: UsersFilters = {}) => ["users", filters] as const;

export function useUsersQuery(filters: UsersFilters = {}, options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: usersKey(filters),
    queryFn: () => getUsers(filters),
    enabled: options.enabled ?? true,
  });
}

function notifyError(title: string, error: unknown) {
  useNotifyStore.getState().show({
    type: "error",
    title,
    message: getErrorMessage(error),
  });
}

function notifySuccess(title: string, message?: string) {
  useNotifyStore.getState().show({
    type: "success",
    title,
    message: message ?? "",
  });
}

export function useCreateUserMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateUserPayload) => createUser(payload),
    onSuccess: (user) => {
      void qc.invalidateQueries({ queryKey: ["users"] });
      notifySuccess("User created", user.email);
    },
    onError: (error) => notifyError("Failed to create user", error),
  });
}

export function useUpdateUserMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateUserPayload }) =>
      updateUser(id, payload),
    onSuccess: (user) => {
      void qc.invalidateQueries({ queryKey: ["users"] });
      void qc.setQueryData<User[] | undefined>(usersKey(), (prev) =>
        prev ? prev.map((u) => (u.id === user.id ? user : u)) : prev,
      );
      notifySuccess("Changes saved");
    },
    onError: (error) => notifyError("Failed to save user", error),
  });
}

export function useDeleteUserMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteUser(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["users"] });
      notifySuccess("User deleted");
    },
    onError: (error) => notifyError("Failed to delete user", error),
  });
}
