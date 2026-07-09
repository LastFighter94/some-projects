import { useSessionStore } from "../model/session.store";
import type { AuthUser } from "../model/types";

export function useCurrentUser(): AuthUser | null {
  return useSessionStore((s) => s.user);
}
