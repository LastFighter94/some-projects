import { parseWhoisToObject, type WhoisObject } from "./whois";
import { parseJsonToWhoisObject } from "./rdap";
//TODO: ждем нормального формата api
function tryParseJson(raw: string): unknown | null {
  const s = raw.trim();
  if (!s) return null;
  if (!(s.startsWith("{") || s.startsWith("["))) return null;

  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

function isRdapJson(x: unknown): x is Record<string, unknown> {
  if (!x || typeof x !== "object" || Array.isArray(x)) return false;
  const o = x as Record<string, unknown>;

  return (
    Array.isArray(o.rdapConformance) ||
    typeof o.objectClassName === "string" ||
    typeof o.ldhName === "string" ||
    Array.isArray(o.entities) ||
    Array.isArray(o.events) ||
    Array.isArray(o.notices)
  );
}

export function parseWhoisOrRdap(raw: string): WhoisObject {
  const json = tryParseJson(raw);
  if (json && isRdapJson(json)) {
    return parseJsonToWhoisObject(json, { maxDepth: 6, arrayMode: "join" }) ?? {};
  }

  return parseWhoisToObject(raw);
}
