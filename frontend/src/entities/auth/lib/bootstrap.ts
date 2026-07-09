import { getMe } from "../model/api";
import { readToken, useSessionStore } from "../model/session.store";

let bootstrapPromise: Promise<void> | null = null;

export function bootstrapSession(): Promise<void> {
  if (bootstrapPromise) return bootstrapPromise;

  const store = useSessionStore.getState();

  if (store.status === "authenticated") {
    bootstrapPromise = Promise.resolve();
    return bootstrapPromise;
  }

  const token = readToken();

  if (!token) {
    store.clear();
    bootstrapPromise = Promise.resolve();
    return bootstrapPromise;
  }

  store.setStatus("loading");

  bootstrapPromise = (async () => {
    try {
      const user = await getMe();
      useSessionStore.setState({
        token,
        user,
        status: "authenticated",
      });
    } catch {
      useSessionStore.getState().clear();
    }
  })();

  return bootstrapPromise;
}

export function resetBootstrap() {
  bootstrapPromise = null;
}
