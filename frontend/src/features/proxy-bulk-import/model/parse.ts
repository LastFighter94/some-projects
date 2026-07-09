import type { CreateProxyBody } from "@/entities/proxy/model/proxy.api";
import type { ProxyProtocol } from "@/entities/proxy/model/types";

const RE =
  /^(?<protocol>https?|socks5):\/\/(?:(?<username>[^:@/\s]+)(?::(?<password>[^@/\s]*))?@)?(?<host>[^:/\s]+):(?<port>\d{1,5})$/i;

function asProtocol(v: string): ProxyProtocol | null {
  const s = v.trim().toLowerCase();
  if (s === "http" || s === "https" || s === "socks5") return s;
  return null;
}

function parsePort(v: string): number | null {
  const n = Number(v);
  if (!Number.isFinite(n)) return null;
  const port = Math.trunc(n);
  if (port < 1 || port > 65535) return null;
  return port;
}

export type ParsedProxyLine = { ok: true; body: CreateProxyBody } | { ok: false; error: string };

export function parseProxyLine(line: string): ParsedProxyLine {
  const raw = line.trim();
  if (!raw) return { ok: false, error: "Empty line" };

  const m = raw.match(RE);
  if (!m?.groups) {
    return {
      ok: false,
      error: "Expected format protocol://[user:password@]host:port",
    };
  }

  const protocol = asProtocol(m.groups.protocol);
  if (!protocol) return { ok: false, error: "Invalid protocol" };

  const host = String(m.groups.host ?? "").trim();
  if (!host) return { ok: false, error: "Empty host" };

  const port = parsePort(String(m.groups.port ?? ""));
  if (port == null) return { ok: false, error: "Invalid port" };

  const username = (m.groups.username ?? "").trim() || undefined;
  const password = (m.groups.password ?? "").trim() || undefined;

  return {
    ok: true,
    body: {
      protocol,
      host,
      port,
      username,
      password,
    },
  };
}
