import { useEffect, useState } from "react";
import { PREVIEW_INSTALL_DURATION_MS } from "./preview-install-constants";

export type PreviewInstallPhase = "idle" | "installing" | "installed";

export function usePreviewInstallState(useSpinnerLoader: boolean) {
  const [phase, setPhase] = useState<PreviewInstallPhase>("idle");
  const [installSession, setInstallSession] = useState(0);
  const activePhase = useSpinnerLoader ? phase : "idle";

  useEffect(() => {
    if (!useSpinnerLoader || phase !== "installing") return;
    const id = window.setTimeout(
      () => setPhase("installed"),
      PREVIEW_INSTALL_DURATION_MS,
    );
    return () => clearTimeout(id);
  }, [phase, useSpinnerLoader]);

  return {
    phase: activePhase,
    installSession,
    isInstalling: activePhase === "installing",
    isInstalled: activePhase === "installed",
    startInstall: () => {
      setInstallSession((n) => n + 1);
      setPhase("installing");
    },
    cancelInstall: () => setPhase("idle"),
    uninstall: () => setPhase("idle"),
  };
}
