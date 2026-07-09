import { http } from "@/shared/api/http";

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

/** Локальное время в формате `YYYY-MM-DD_HH-mm-ss` — безопасно для имён файлов. */
export function fmtFilenameTimestamp(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = pad2(date.getMonth() + 1);
  const d = pad2(date.getDate());
  const hh = pad2(date.getHours());
  const mm = pad2(date.getMinutes());
  const ss = pad2(date.getSeconds());
  return `${y}-${m}-${d}_${hh}-${mm}-${ss}`;
}

const FILENAME_FORBIDDEN_RE = /[\\/:*?"<>|]/g;

/** Заменяет в имени файла символы, недопустимые на основных ОС (Win/macOS/Linux). */
export function sanitizeFilename(name: string): string {
  let out = "";
  for (const ch of name) {
    const code = ch.charCodeAt(0);
    out += code < 0x20 ? "_" : ch;
  }
  return out.replace(FILENAME_FORBIDDEN_RE, "_").trim();
}

/**
 * Скачивает файл по URL через axios (с токеном) и сохраняет с указанным именем.
 * Бросает исключение при ошибке сети/сервера — обработать на стороне вызывающего.
 */
export async function downloadFileFromUrl(url: string, filename: string): Promise<void> {
  const response = await http.get<Blob>(url, { responseType: "blob" });
  const blobUrl = URL.createObjectURL(response.data);

  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = sanitizeFilename(filename);
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();

  // Освобождаем object URL чуть позже, чтобы клик гарантированно успел отработать.
  setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
}
