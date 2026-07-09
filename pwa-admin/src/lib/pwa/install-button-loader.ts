import type { InstallButtonLoader } from "@/api/pwas";

export const INSTALL_BUTTON_LOADER_OPTIONS: {
  value: InstallButtonLoader;
  label: string;
}[] = [
  { value: "none", label: "Не использовать" },
  { value: "spinner", label: "Спиннер" },
];

export function normalizeInstallButtonLoader(
  value: InstallButtonLoader,
): InstallButtonLoader {
  return value === "spinner" ? "spinner" : "none";
}
