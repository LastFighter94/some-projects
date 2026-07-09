/** Passed with `navigate(..., { state })` when opening `/search/:domainId` from a section. */
export type DomainDetailsLocationState = {
  fromApp?: boolean;
  detailsNav?: "dropcatch" | "search";
};

export function domainDetailsNavState(
  detailsNav: NonNullable<DomainDetailsLocationState["detailsNav"]>,
): DomainDetailsLocationState {
  return { fromApp: true, detailsNav };
}

function isSearchDetailsPath(pathname: string): boolean {
  return /^\/search\/\d+$/.test(pathname);
}

function readDetailsNav(state: unknown): DomainDetailsLocationState["detailsNav"] {
  return (state as DomainDetailsLocationState | null)?.detailsNav;
}

/** Top nav «DropCatch»: active on /dropcatch/* or domain card opened from DropCatch. */
export function isDropcatchNavbarActive(pathname: string, state: unknown): boolean {
  if (pathname.startsWith("/dropcatch")) return true;
  return isSearchDetailsPath(pathname) && readDetailsNav(state) === "dropcatch";
}

/** Top nav «All Domains»: active on /search/* except domain details opened from DropCatch. */
export function isAllDomainsNavbarActive(pathname: string, state: unknown): boolean {
  if (!pathname.startsWith("/search")) return false;
  if (isSearchDetailsPath(pathname) && readDetailsNav(state) === "dropcatch") return false;
  return true;
}
