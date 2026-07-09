import { useMatches } from "@tanstack/react-router";

export type Crumb = { label: string; href?: string };

declare module "@tanstack/react-router" {
  interface StaticDataRouteOption {
    breadcrumbs?: Crumb[];
  }
}

export function useBreadcrumbs(): Crumb[] {
  const matches = useMatches();
  let result: Crumb[] = [];

  for (const m of matches) {
    const fromStatic = (m.staticData as { breadcrumbs?: Crumb[] })?.breadcrumbs;
    const fromLoader = (m.loaderData as { breadcrumbs?: Crumb[] } | undefined)
      ?.breadcrumbs;
    const found = fromStatic ?? fromLoader;
    if (found && found.length >= result.length) {
      result = found;
    }
  }

  return result;
}
