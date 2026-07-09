import type { WhoisObject } from "./whois";

type FlattenOptions = {
  maxDepth?: number;
  arrayMode?: "index" | "join";
  joinDelimiter?: string;
};

function isPrimitive(v: unknown) {
  return v == null || typeof v === "string" || typeof v === "number" || typeof v === "boolean";
}

function add(out: WhoisObject, key: string, value: string) {
  const v = value.trim();
  if (!v) return;

  const prev = out[key];
  if (prev === undefined) out[key] = v;
  else if (Array.isArray(prev)) prev.push(v);
  else out[key] = [prev, v];
}
//TODO: ждем нормального формата api
export function parseJsonToWhoisObject(
  input: unknown,
  opts: FlattenOptions = {},
): WhoisObject | null {
  const { maxDepth = 6, arrayMode = "index" } = opts;

  let obj: unknown = input;

  if (typeof input === "string") {
    try {
      obj = JSON.parse(input);
    } catch {
      return null;
    }
  }

  if (!obj || typeof obj !== "object") return null;

  const out: WhoisObject = {};

  const walk = (node: unknown, path: string, depth: number) => {
    if (depth > maxDepth) {
      add(out, path, JSON.stringify(node));
      return;
    }

    if (isPrimitive(node)) {
      add(out, path, node === null || node === undefined ? "" : String(node));
      return;
    }

    if (Array.isArray(node)) {
      if (arrayMode === "join") {
        const values = node.map((x) => (isPrimitive(x) ? String(x) : JSON.stringify(x)));
        out[path] = values;
        return;
      }

      node.forEach((item, i) => {
        const nextPath = `${path}[${i}]`;
        walk(item, nextPath, depth + 1);
      });
      return;
    }

    for (const [k, v] of Object.entries(node)) {
      const safeKey = k.replace(/\s+/g, "_");
      const nextPath = path ? `${path}.${safeKey}` : safeKey;
      walk(v, nextPath, depth + 1);
    }
  };

  walk(obj, "", 0);

  if (out[""]) delete out[""];

  return Object.keys(out).length ? out : null;
}
