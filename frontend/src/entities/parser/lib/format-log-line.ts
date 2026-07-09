import type { ParserLogDto } from "@/entities/parser/model/types";

function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** Склонение: 1 ссылку, 2–4 ссылки, 5+ ссылок (упрощённо для типичных чисел). */
function linksCountWord(n: number): string {
  return n === 1 ? "link" : "links";
}

function bracketed(timestamp: string, body: string): string {
  return `[${formatTimestamp(timestamp)}] ${body}`;
}

function formatPageParsed(log: ParserLogDto): string | null {
  const { found_links: n, page_url, start_url } = log;
  if (n == null || !page_url) return null;
  const origin = start_url ?? "—";
  return `Parser ${origin} found ${n} ${linksCountWord(n)} on ${page_url}`;
}

function formatStarted(log: ParserLogDto): string | null {
  const { start_url } = log;
  if (!start_url) return null;
  return `Parser ${start_url} started`;
}

function formatFinished(log: ParserLogDto): string | null {
  const { start_url, error } = log;
  if (!start_url) return null;
  const base = `Parser ${start_url} finished`;
  if (error?.trim()) return `${base}: ${error.trim()}`;
  return base;
}

export function formatParserLogLine(log: ParserLogDto): string {
  const ts = log.timestamp;

  switch (log.event) {
    case "page_parsed": {
      const line = formatPageParsed(log);
      if (line) return bracketed(ts, line);
      break;
    }
    case "started": {
      const line = formatStarted(log);
      if (line) return bracketed(ts, line);
      break;
    }
    case "finished": {
      const line = formatFinished(log);
      if (line) return bracketed(ts, line);
      break;
    }
    default:
      break;
  }

  return bracketed(ts, log.message);
}
