import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { createCampaign } from "@/api/campaigns";
import { uploadFile } from "@/api/uploads";
import { toastError } from "@/lib/toast";
import type { CreateCampaignInput } from "@/api/campaigns";
import {
  usePushCreateStore,
  type ValidationErrors,
} from "@/store/use-push-create-store";

function notifyHiddenErrors(errors: ValidationErrors) {
  if (errors.pwaIds) {
    toast.error("Выберите PWA во вкладке «Сегментация PUSH»");
  }
}

async function buildPayload(
  state: ReturnType<typeof usePushCreateStore.getState>,
  withRunAt: boolean,
): Promise<CreateCampaignInput> {
  let resolvedIconUrl = state.iconUrl;
  if (!state.usePwaIcon && state.iconFile) {
    const { url } = await uploadFile(state.iconFile);
    resolvedIconUrl = url;
  }

  const payload: CreateCampaignInput = {
    name: state.name,
    type: state.type === "one-time" ? "oneshot" : "interval",
    title: state.notificationTitle,
    body: state.notificationText,
    pwa_ids: state.pwaIds,
    icon_mode: state.usePwaIcon ? "pwa" : "custom",
    ...(!state.usePwaIcon && resolvedIconUrl
      ? { icon_url: resolvedIconUrl }
      : {}),
    ...(state.clickUrl ? { click_url: state.clickUrl } : {}),
    ...(state.tags.length ? { tags: state.tags } : {}),
    ...(state.pwaTags.length ? { pwa_tags: state.pwaTags } : {}),
    ...(state.domainIds.length ? { domain_ids: state.domainIds } : {}),
    ...(state.countries.length ? { countries: state.countries } : {}),
    ...(state.timezone ? { timezone: state.timezone } : {}),
    ...(state.type === "interval" && state.intervalSeconds
      ? { interval_seconds: state.intervalSeconds }
      : {}),
  };

  if (withRunAt && state.scheduledDate && state.scheduledTime) {
    payload.run_at = Math.floor(
      new Date(`${state.scheduledDate}T${state.scheduledTime}`).getTime() /
        1000,
    );
  }

  return payload;
}

export function usePushCreateActions() {
  const navigate = useNavigate();
  const { validate, reset } = usePushCreateStore();
  const [loading, setLoading] = useState(false);

  async function saveDraft() {
    const errors = usePushCreateStore.getState().getErrors();
    if (!validate()) {
      notifyHiddenErrors(errors);
      return;
    }
    setLoading(true);
    try {
      await createCampaign(
        await buildPayload(usePushCreateStore.getState(), false),
      );
      toast.success("Рассылка сохранена");
      reset();
      navigate({ to: "/push" });
    } catch (e) {
      toastError(e, "Не удалось сохранить рассылку");
    } finally {
      setLoading(false);
    }
  }

  async function saveAndLaunch() {
    const errors = usePushCreateStore.getState().getErrors();
    if (!validate(true)) {
      notifyHiddenErrors(errors);
      return;
    }
    setLoading(true);
    try {
      await createCampaign(
        await buildPayload(usePushCreateStore.getState(), true),
      );
      toast.success("Рассылка запущена");
      reset();
      navigate({ to: "/push" });
    } catch (e) {
      toastError(e, "Не удалось запустить рассылку");
    } finally {
      setLoading(false);
    }
  }

  function cancel() {
    reset();
    navigate({ to: "/push" });
  }

  return { saveDraft, saveAndLaunch, cancel, loading };
}
