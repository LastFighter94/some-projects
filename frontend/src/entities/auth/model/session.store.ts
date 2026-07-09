import { create } from "zustand";
import type { AuthUser } from "./types";

const TOKEN_KEY = "pbn.token";

export function readToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function writeToken(token: string | null) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore (private mode etc.)
  }
}

export type SessionStatus = "idle" | "loading" | "authenticated" | "unauthenticated";

type SessionState = {
  token: string | null;
  user: AuthUser | null;
  expiresAt: string | null;
  status: SessionStatus;

  setSession: (token: string, user: AuthUser, expiresAt?: string | null) => void;
  setUser: (user: AuthUser) => void;
  setStatus: (status: SessionStatus) => void;
  clear: () => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  token: readToken(),
  user: null,
  expiresAt: null,
  status: "idle",

  setSession: (token, user, expiresAt = null) => {
    writeToken(token);
    set({ token, user, expiresAt, status: "authenticated" });
  },

  setUser: (user) => set({ user }),

  setStatus: (status) => set({ status }),

  clear: () => {
    writeToken(null);
    set({ token: null, user: null, expiresAt: null, status: "unauthenticated" });
  },
}));
