import * as React from "react";
import { fetchAuthorized } from "@/lib/api/client";

type Props = React.ImgHTMLAttributes<HTMLImageElement>;

// Renders auth-protected images. Blob/data URLs pass through directly.
// Server URLs are fetched with Authorization headers and displayed via a local blob URL.
export function ProtectedImg({ src, ...props }: Props) {
  // Only set when an async fetch completes — never set synchronously in an effect.
  const [asyncResult, setAsyncResult] = React.useState<{
    src: string;
    blobUrl: string;
  } | null>(null);
  const ownedBlobRef = React.useRef<string>("");

  React.useEffect(() => {
    if (!src || src.startsWith("blob:") || src.startsWith("data:")) {
      // Passthrough URL — revoke any blob we previously owned and do nothing else.
      if (ownedBlobRef.current) {
        URL.revokeObjectURL(ownedBlobRef.current);
        ownedBlobRef.current = "";
      }
      return;
    }

    const controller = new AbortController();

    fetchAuthorized(src, controller.signal)
      .then((res) => (res.ok ? res.blob() : Promise.reject()))
      .then((blob) => {
        if (ownedBlobRef.current) URL.revokeObjectURL(ownedBlobRef.current);
        const url = URL.createObjectURL(blob);
        ownedBlobRef.current = url;
        setAsyncResult({ src, blobUrl: url });
      })
      .catch(() => {
        // Fallback: try the URL directly (works if CORS is fine after all)
        setAsyncResult({ src, blobUrl: src });
      });

    return () => controller.abort();
  }, [src]);

  React.useEffect(
    () => () => {
      if (ownedBlobRef.current) URL.revokeObjectURL(ownedBlobRef.current);
    },
    [],
  );

  // Derive display URL in render — no synchronous setState needed.
  const isPassthrough =
    !src || src.startsWith("blob:") || src.startsWith("data:");
  const displaySrc = isPassthrough
    ? (src ?? "")
    : asyncResult?.src === src
      ? asyncResult.blobUrl
      : "";

  if (!displaySrc) return null;
  return <img src={displaySrc} {...props} />;
}
