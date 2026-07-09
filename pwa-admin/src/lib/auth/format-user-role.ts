const ROLE_LABELS: Record<string, string> = {
  admin: "Admin",
  user: "Пользователь",
};

export function formatUserRole(role: string): string {
  return ROLE_LABELS[role] ?? role.charAt(0).toUpperCase() + role.slice(1);
}
