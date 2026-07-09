import { ResponsibleUser } from 'src/api/responsibleUsers/models';
import { fetchResponsibleUsersData } from 'src/api/responsibleUsers/api';
import { compressToUTF16, decompressFromUTF16 } from 'lz-string';

const CACHE_KEY = 'cachedUsers';
const CACHE_TIMESTAMP_KEY = 'cachedUsersTimestamp';
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export function logCacheSize(data: unknown, label: string) {
  try {
    const json = JSON.stringify(data);
    const sizeBytes = new Blob([json]).size;
    const sizeKB = (sizeBytes / 1024).toFixed(2);
    console.log(`[Cache Size] ${label}: ${sizeKB} KB`);
  } catch (e) {
    console.warn(`[Cache Size] Ошибка при вычислении размера ${label}:`, e);
  }
}

// Функция для сжатия данных в строку и сохранения в localStorage
function setCompressed(key: string, data: unknown) {
  const json = JSON.stringify(data);
  const compressed = compressToUTF16(json);

  localStorage.setItem(key, compressed);
}

// Функция для получения и разжатия данных из localStorage
function getDecompressed<T>(key: string): T | null {
  const compressed = localStorage.getItem(key);
  if (!compressed) return null;

  const json = decompressFromUTF16(compressed);
  return json ? JSON.parse(json) : null;
}

export async function getCachedUsers(): Promise<ResponsibleUser[]> {
  const cached = getDecompressed<ResponsibleUser[]>(CACHE_KEY);
  const timestamp: number | null = Number(
    localStorage.getItem(CACHE_TIMESTAMP_KEY),
  );

  const isCacheValid =
    cached && timestamp && Date.now() - timestamp < ONE_DAY_MS;

  if (isCacheValid) {
    return cached;
  }

  try {
    const response = await fetchResponsibleUsersData();
    const users = response?.users ?? [];

    // Сжимаем и сохраняем данные
    setCompressed(CACHE_KEY, users);
    localStorage.setItem(CACHE_TIMESTAMP_KEY, Date.now().toString());

    return users;
  } catch (e) {
    console.error('Ошибка при получении пользователей:', e);

    // Очистка localStorage в случае ошибки
    localStorage.removeItem(CACHE_KEY);
    localStorage.removeItem(CACHE_TIMESTAMP_KEY);

    throw e;
  }
}
