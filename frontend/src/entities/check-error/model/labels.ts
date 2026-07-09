import {
  Activity,
  Archive,
  Ban,
  Braces,
  FileWarning,
  Globe,
  HelpCircle,
  KeyRound,
  Network,
  ScanSearch,
  ServerCrash,
  ShieldAlert,
  Tag,
  TimerOff,
  WifiOff,
  type LucideIcon,
} from "lucide-react";

import type { CheckType, ErrorType } from "./types";

export const CHECK_TYPE_LABEL: Record<CheckType, string> = {
  whois: "WHOIS",
  ns_http: "NS / HTTP",
  ahrefs: "Ahrefs",
  webarchive: "Web Archive",
  public_list: "Spam blacklist",
  for_sale: "For sale",
};

export const CHECK_TYPE_OPTIONS: { value: CheckType; label: string }[] = (
  Object.keys(CHECK_TYPE_LABEL) as CheckType[]
).map((value) => ({ value, label: CHECK_TYPE_LABEL[value] }));

export const ERROR_TYPE_LABEL: Record<ErrorType, string> = {
  auth_error: "Auth",
  forbidden: "Forbidden",
  rate_limit: "Rate limit",
  server_error: "Server",
  timeout: "Timeout",
  request_failed: "Request failed",
  invalid_response_format: "Format",
  json_parser_error: "Parser",
  proxy_connection_failed: "Proxy",
  unknown_error: "Unknown",
};

export const ERROR_TYPE_OPTIONS: { value: ErrorType; label: string }[] = (
  Object.keys(ERROR_TYPE_LABEL) as ErrorType[]
).map((value) => ({ value, label: ERROR_TYPE_LABEL[value] }));

/** Цветовой тон бейджа по таблице из §5 спеки. */
export type ErrorTypeTone = "red" | "orange" | "amber" | "violet" | "slate";

export const ERROR_TYPE_TONE: Record<ErrorType, ErrorTypeTone> = {
  auth_error: "red",
  server_error: "red",
  forbidden: "orange",
  request_failed: "orange",
  proxy_connection_failed: "orange",
  rate_limit: "amber",
  timeout: "amber",
  invalid_response_format: "violet",
  json_parser_error: "violet",
  unknown_error: "slate",
};

export const ERROR_TYPE_ICON: Record<ErrorType, LucideIcon> = {
  auth_error: KeyRound,
  forbidden: Ban,
  rate_limit: TimerOff,
  server_error: ServerCrash,
  timeout: TimerOff,
  request_failed: WifiOff,
  invalid_response_format: FileWarning,
  json_parser_error: Braces,
  proxy_connection_failed: Network,
  unknown_error: HelpCircle,
};

export const CHECK_TYPE_ICON: Record<CheckType, LucideIcon> = {
  whois: ScanSearch,
  ns_http: Globe,
  ahrefs: Activity,
  webarchive: Archive,
  public_list: ShieldAlert,
  for_sale: Tag,
};

const KNOWN_SOURCES: Record<string, string> = {
  whoxy: "Whoxy",
  whoisxmlapi: "WhoisXMLAPI",
  ns_checker: "NS checker",
  http_checker: "HTTP checker",
  ahrefs: "Ahrefs",
  wayback: "Wayback",
  public_list_checker: "Spam blacklist",
  for_sale_checker: "For sale checker",
};

export function fmtSourceLabel(source: string | null | undefined): string {
  if (!source) return "—";
  return KNOWN_SOURCES[source] ?? source;
}
