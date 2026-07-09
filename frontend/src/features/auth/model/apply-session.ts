import { type AuthUser, resetBootstrap, useSessionStore } from "@/entities/auth";

export function applySession(token: string, user: AuthUser, expiresAt: string) {
  useSessionStore.getState().setSession(token, user, expiresAt);
  resetBootstrap();
}
