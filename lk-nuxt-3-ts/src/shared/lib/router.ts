/**
 * Типизация из Vue Router
 *
 * В исходниках Vue Router 4:
 *
 * interface RouteParams {
 * [key: string]: string | string[]
 * }
 *
 * Nuxt 3 просто экспортирует это без обёрток.
 * ➡️ Router не может гарантировать, что параметр всегда одиночный, поэтому TS без deviceParam кидает ошибку
 */
export function normalizeRouteParam(
  param: string | string[] | undefined,
): string | undefined {
  return Array.isArray(param) ? param[0] : param;
}
