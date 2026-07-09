import { useState, type ReactNode } from "react";
import { PwaCreateStoreCtx, makePwaCreateStore } from "./use-pwa-create-store";

export function PwaCreateStoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(makePwaCreateStore);
  return (
    <PwaCreateStoreCtx.Provider value={store}>
      {children}
    </PwaCreateStoreCtx.Provider>
  );
}
