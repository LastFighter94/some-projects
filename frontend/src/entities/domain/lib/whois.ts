export type WhoisObject = Record<string, string | string[]>;

const KEY_RE = /^([A-Za-z][A-Za-z0-9 _/-]{1,64}):\s*(.*)$/;

function toKey(label: string): string {
  return label
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "") // убираем точки и всякий мусор
    .replace(/\s+/g, "_"); // пробелы в _
}
//TODO: ждем нормального формата api
export function parseWhoisToObject(raw: string): WhoisObject {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const out: WhoisObject = {};
  let lastKey: string | null = null;

  for (const line of lines) {
    const match = line.match(KEY_RE);

    if (match) {
      const label = match[1]!.trim();
      const value = match[2]!.trim();
      const key = toKey(label);

      lastKey = key;

      const prev = out[key];
      if (prev === undefined) {
        out[key] = value;
      } else if (Array.isArray(prev)) {
        prev.push(value);
      } else {
        out[key] = [prev, value];
      }
      continue;
    }

    if (lastKey) {
      const prev = out[lastKey];
      if (prev === undefined) continue;

      if (Array.isArray(prev)) {
        prev[prev.length - 1] = `${prev[prev.length - 1]}\n${line}`.trim();
      } else {
        out[lastKey] = `${prev}\n${line}`.trim();
      }
    }
  }

  return out;
}
