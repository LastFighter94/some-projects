// Пустая строка считается валидной — обязательность поля проверяется отдельно по контексту (см. конкретные секции).
export function isValidUrl(value: string): boolean {
  if (!value.trim()) return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export const URL_ERROR_MESSAGE = "Введите корректный URL (https://...)";
export const REQUIRED_ERROR_MESSAGE = "Обязательное поле";
