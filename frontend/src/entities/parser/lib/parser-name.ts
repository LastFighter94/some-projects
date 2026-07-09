/** Имя парсера для API: из hostname ссылки, до 255 символов. */
export function defaultParserNameFromUrl(startUrl: string): string {
  try {
    const host = new URL(startUrl).hostname;
    return host.length > 255 ? host.slice(0, 255) : host;
  } catch {
    return "Parser";
  }
}
