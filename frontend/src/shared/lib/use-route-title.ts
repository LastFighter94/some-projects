import { useEffect } from "react";
import { useMatches } from "react-router-dom";

type TitleFn = (ctx: { params: Record<string, string | undefined> }) => string;
type HandleWithTitle = { title?: string | TitleFn };

export function useRouteTitle(appName = "PBN.BOT") {
  const matches = useMatches();

  useEffect(() => {
    const withTitle = [...matches].reverse().find((m) => {
      const h = m.handle as HandleWithTitle | undefined;
      return Boolean(h?.title);
    });

    const handle = withTitle?.handle as HandleWithTitle | undefined;

    let title = appName;

    if (handle?.title) {
      if (typeof handle.title === "function") {
        title = `${handle.title({ params: withTitle?.params ?? {} })} — ${appName}`;
      } else {
        title = `${handle.title} — ${appName}`;
      }
    }

    document.title = title;
  }, [matches, appName]);
}
