import * as React from "react";
import {
  previewCampaignAudience,
  type CampaignAudiencePlatform,
  type CampaignAudiencePreviewResponse,
} from "@/api/campaign-audience";
import { usePushCreateStore } from "@/store/use-push-create-store";
import { ApiException } from "@/lib/api/types";

const DEBOUNCE_MS = 300;

const EMPTY_PREVIEW: CampaignAudiencePreviewResponse = {
  subscriber_count: 0,
  pwa_count: 0,
  country_count: 0,
  behavior_counts: {
    impressions: 0,
    clicks: 0,
    closes: 0,
    registrations: 0,
    deposits: 0,
  },
};

function toApiException(err: unknown): ApiException {
  if (err instanceof ApiException) return err;
  return new ApiException(
    {
      kind: "internal",
      message: err instanceof Error ? err.message : String(err),
    },
    0,
  );
}

export function useCampaignAudiencePreview(
  platforms: CampaignAudiencePlatform[],
) {
  const pwaIds = usePushCreateStore((s) => s.pwaIds);
  const pwaTags = usePushCreateStore((s) => s.pwaTags);
  const domainIds = usePushCreateStore((s) => s.domainIds);
  const countries = usePushCreateStore((s) => s.countries);

  const [data, setData] =
    React.useState<CampaignAudiencePreviewResponse>(EMPTY_PREVIEW);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<ApiException | null>(null);
  const requestIdRef = React.useRef(0);

  const platformsKey = platforms.join(",");
  const filtersKey = JSON.stringify({
    pwaIds,
    pwaTags,
    domainIds,
    countries,
  });

  React.useEffect(() => {
    const abortController = new AbortController();

    const timer = setTimeout(() => {
      const id = ++requestIdRef.current;
      setLoading(true);
      setError(null);

      previewCampaignAudience(
        {
          pwa_ids: pwaIds,
          pwa_tags: pwaTags,
          domain_ids: domainIds,
          countries,
          platforms,
        },
        abortController.signal,
      )
        .then((result) => {
          if (id !== requestIdRef.current) return;
          setData(result);
          setError(null);
        })
        .catch((err) => {
          if (err instanceof DOMException && err.name === "AbortError") return;
          if (id !== requestIdRef.current) return;
          setError(toApiException(err));
        })
        .finally(() => {
          if (id === requestIdRef.current) setLoading(false);
        });
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      abortController.abort();
      requestIdRef.current++;
    };
    // platformsKey — стабильный ключ вместо массива platforms
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersKey, platformsKey]);

  return { data, loading, error };
}
