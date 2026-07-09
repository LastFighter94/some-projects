import { useNotifyStore } from "@/shared/model/notify.store";

function notifyCopied() {
  useNotifyStore.getState().show({
    type: "success",
    title: "Copied",
    message: "Copied successfully!",
  });
}

function notifyError() {
  useNotifyStore.getState().show({
    type: "error",
    title: "Error",
    message: "Failed to copy",
  });
}

function copyWithFallback(text: string) {
  const ta = document.createElement("textarea");
  ta.value = text;

  ta.style.position = "fixed";
  ta.style.top = "-9999px";
  ta.style.left = "-9999px";
  ta.style.opacity = "0";

  document.body.appendChild(ta);
  ta.focus();
  ta.select();

  const ok = document.execCommand("copy");
  document.body.removeChild(ta);

  if (!ok) throw new Error("execCommand copy failed");
}

export async function copyToClipboard(text: string): Promise<boolean> {
  const value = (text ?? "").toString();
  if (!value.trim()) return false;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
    } else {
      copyWithFallback(value);
    }

    notifyCopied();
    return true;
  } catch {
    try {
      copyWithFallback(value);
      notifyCopied();
      return true;
    } catch {
      notifyError();
      return false;
    }
  }
}
