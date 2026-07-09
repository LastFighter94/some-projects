import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  createPwa,
  updatePwa,
  uploadWhitePage,
  applyTemplate,
} from "@/api/pwas";
import { toastError } from "@/lib/toast";
import {
  usePwaCreateStore,
  usePwaCreateStoreCtx,
} from "@/store/use-pwa-create-store";
import { buildContentInput, buildTrackerInput } from "@/store/pwa-create-utils";
import type { PwaCreateStep } from "@/store/use-pwa-create-store";

const TOTAL_STEPS: PwaCreateStep = 4;

export function usePwaCreateActions() {
  const navigate = useNavigate();
  const store = usePwaCreateStore();
  const storeInstance = usePwaCreateStoreCtx();
  const [loading, setLoading] = useState(false);

  async function persistDraft(): Promise<number | null> {
    const s = storeInstance.getState();
    const domainId = s.resolvedDomainId();
    const tracker = buildTrackerInput(s.step2, s.meta);

    let pwaId = s.draftId;

    if (pwaId) {
      await updatePwa(pwaId, {
        name: s.meta.name || "Черновик PWA",
        ...(domainId !== null ? { domain_id: domainId } : {}),
        content: buildContentInput(s.step4, s.step3),
        tracker,
        screenshots: s.step4.screenshots,
        reviews: s.step4.reviews,
        recommended: s.step4.recommended.map((r, i) => ({
          ...r,
          sort_order: i,
        })),
        geo_rules: s.step2.geoRules,
        tags: s.meta.tags,
      });
    } else {
      const result = await createPwa({
        name: s.meta.name || "Черновик PWA",
        template: s.step3.template,
        default_locale: s.meta.defaultLocale,
        use_browser_language: s.meta.useBrowserLanguage,
        ...(domainId !== null ? { domain_id: domainId } : {}),
        content: buildContentInput(s.step4, s.step3),
        tracker,
        screenshots: s.step4.screenshots,
        reviews: s.step4.reviews,
        recommended: s.step4.recommended.map((r, i) => ({
          ...r,
          sort_order: i,
        })),
        geo_rules: s.step2.geoRules,
        tags: s.meta.tags,
      });
      pwaId = result.pwa.id;
      store.setDraftId(pwaId);
    }

    if (s.step3.mediaTemplateId) {
      await applyTemplate(pwaId, {
        media_template_id: s.step3.mediaTemplateId,
        mode: "fill",
      });
    }

    if (s.step2.whitePageFile) {
      const { white_page_asset_url } = await uploadWhitePage(
        pwaId,
        s.step2.whitePageFile,
      );
      await updatePwa(pwaId, { tracker: { ...tracker, white_page_asset_url } });
      store.setStep2({
        whitePageAssetUrl: white_page_asset_url,
        whitePageFile: null,
      });
    }

    return pwaId;
  }

  async function nextStep() {
    setLoading(true);
    try {
      await persistDraft();
      const next = Math.min(
        store.currentStep + 1,
        TOTAL_STEPS,
      ) as PwaCreateStep;
      store.setStep(next);
    } catch (e) {
      toastError(e, "Не удалось сохранить черновик");
    } finally {
      setLoading(false);
    }
  }

  function prevStep() {
    const prev = Math.max(store.currentStep - 1, 1) as PwaCreateStep;
    store.setStep(prev);
  }

  async function saveDraft() {
    setLoading(true);
    try {
      await persistDraft();
      toast.success("PWA сохранена");
      store.reset();
      navigate({ to: "/pwa" });
    } catch (e) {
      toastError(e, "Не удалось сохранить PWA");
    } finally {
      setLoading(false);
    }
  }

  function cancel() {
    store.reset();
    navigate({ to: "/pwa" });
  }

  return {
    nextStep,
    prevStep,
    saveDraft,
    cancel,
    loading,
    currentStep: store.currentStep,
  };
}
