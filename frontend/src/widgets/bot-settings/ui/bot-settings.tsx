import { useMemo, useState } from "react";
import { Card, CardContent } from "@/shared/ui/kit/card";
import { Button } from "@/shared/ui/kit/button";
import { Input } from "@/shared/ui/kit/input";
import { Switch } from "@/shared/ui/kit/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/kit/select";
import { Loader } from "@/shared/ui/loader/loader";
import { fmtDateTime } from "@/shared/lib/format/date";
import { cn } from "@/shared/lib/utils";
import type {
  NotificationSettingsDto,
  UpdateNotificationSettingsBody,
} from "@/entities/notification-settings";
import { useNotificationSettingsQuery } from "@/features/notification-settings-admin/model/queries";
import { useUpdateNotificationSettingsMutation } from "@/features/notification-settings-admin/model/mutations";

const HOUR_OPTIONS = Array.from({ length: 24 }, (_, i) => i);

type FormState = {
  tokenInput: string;
  alertChatIdInput: string;
  clearAlertChatId: boolean;
  dailyEnabled: boolean;
  keyAlertsEnabled: boolean;
  hour: number;
};

function deriveFormState(data: NotificationSettingsDto): FormState {
  return {
    tokenInput: "",
    alertChatIdInput: data.alert_chat_id != null ? String(data.alert_chat_id) : "",
    clearAlertChatId: false,
    dailyEnabled: data.daily_report_enabled,
    keyAlertsEnabled: data.key_error_alerts_enabled,
    hour: data.daily_report_hour_utc,
  };
}

export function BotSettings() {
  const query = useNotificationSettingsQuery();
  const updateMutation = useUpdateNotificationSettingsMutation();
  const data = query.data;

  // Sync derived form state with server data during render (React 19 pattern):
  // when `data` reference changes (after fetch / refetch / setQueryData) — reseed inputs.
  const [syncedData, setSyncedData] = useState<NotificationSettingsDto | null>(data ?? null);
  const [form, setForm] = useState<FormState>(() =>
    data
      ? deriveFormState(data)
      : {
          tokenInput: "",
          alertChatIdInput: "",
          clearAlertChatId: false,
          dailyEnabled: false,
          keyAlertsEnabled: false,
          hour: 0,
        },
  );

  if (data && data !== syncedData) {
    setSyncedData(data);
    setForm(deriveFormState(data));
  }

  const { tokenInput, alertChatIdInput, clearAlertChatId, dailyEnabled, keyAlertsEnabled, hour } =
    form;

  const setTokenInput = (v: string) => setForm((f) => ({ ...f, tokenInput: v }));
  const setAlertChatIdInput = (v: string) =>
    setForm((f) => ({ ...f, alertChatIdInput: v, clearAlertChatId: false }));
  const handleClearChatId = () =>
    setForm((f) => ({ ...f, alertChatIdInput: "", clearAlertChatId: true }));
  const setDailyEnabled = (v: boolean) => setForm((f) => ({ ...f, dailyEnabled: v }));
  const setKeyAlertsEnabled = (v: boolean) => setForm((f) => ({ ...f, keyAlertsEnabled: v }));
  const setHour = (v: number) => setForm((f) => ({ ...f, hour: v }));

  const diff = useMemo<UpdateNotificationSettingsBody>(() => {
    if (!data) return {};
    const body: UpdateNotificationSettingsBody = {};

    if (tokenInput.trim()) {
      body.bot_token = tokenInput.trim();
    }

    if (clearAlertChatId) {
      body.clear_alert_chat_id = true;
    } else if (alertChatIdInput !== "") {
      const parsed = Number(alertChatIdInput);
      if (Number.isFinite(parsed) && parsed !== data.alert_chat_id) {
        body.alert_chat_id = parsed;
      }
    } else if (data.alert_chat_id != null) {
      body.clear_alert_chat_id = true;
    }

    if (dailyEnabled !== data.daily_report_enabled) {
      body.daily_report_enabled = dailyEnabled;
    }
    if (keyAlertsEnabled !== data.key_error_alerts_enabled) {
      body.key_error_alerts_enabled = keyAlertsEnabled;
    }
    if (hour !== data.daily_report_hour_utc) {
      body.daily_report_hour_utc = hour;
    }

    return body;
  }, [data, tokenInput, alertChatIdInput, clearAlertChatId, dailyEnabled, keyAlertsEnabled, hour]);

  const hasChanges = Object.keys(diff).length > 0;

  const handleReset = () => {
    if (!data) return;
    setForm(deriveFormState(data));
  };

  const handleSave = () => {
    if (!hasChanges) return;
    updateMutation.mutate(diff);
  };

  const alertChatIdParsed = alertChatIdInput === "" ? null : Number(alertChatIdInput);
  const alertChatIdInvalid =
    alertChatIdInput !== "" &&
    (!Number.isFinite(alertChatIdParsed) || !Number.isInteger(alertChatIdParsed));

  if (query.isPending) {
    return (
      <Card className="rounded-md overflow-hidden pt-0 gap-0">
        <div className="h-[45px] px-4 flex items-center bg-muted/40 border-b">
          <h2 className="text-base font-semibold leading-none">Telegram bot settings</h2>
        </div>
        <CardContent className="px-4 py-6 flex items-center justify-center">
          <Loader />
        </CardContent>
      </Card>
    );
  }

  if (query.isError || !data) {
    return (
      <Card className="rounded-md overflow-hidden pt-0 gap-0">
        <div className="h-[45px] px-4 flex items-center bg-muted/40 border-b">
          <h2 className="text-base font-semibold leading-none">Telegram bot settings</h2>
        </div>
        <CardContent className="px-4 py-4">
          <div className="text-destructive text-sm">
            {query.error instanceof Error ? query.error.message : "Failed to load settings"}
          </div>
          <Button variant="outline" size="sm" className="mt-3" onClick={() => void query.refetch()}>
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  const saveDisabled = !hasChanges || updateMutation.isPending || alertChatIdInvalid;

  return (
    <Card className="rounded-md overflow-hidden pt-0 gap-0">
      <div className="h-[45px] px-4 flex items-center bg-muted/40 border-b">
        <h2 className="text-base font-semibold leading-none">Telegram bot settings</h2>
      </div>

      <CardContent className="px-4 py-4 flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium">Bot token</label>
            <span
              className={cn(
                "text-xs px-2 py-0.5 rounded-full border",
                data.bot_token_set
                  ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/30 dark:text-emerald-400"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {data.bot_token_set ? "Token set" : "Token not set"}
            </span>
          </div>
          <Input
            type="password"
            autoComplete="new-password"
            placeholder="123456:ABC..."
            value={tokenInput}
            onChange={(e) => setTokenInput(e.target.value)}
            className="max-w-[420px]"
          />
          <p className="text-xs text-muted-foreground">
            For security reasons the current token is never shown. Fill in this field only to
            replace it.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Alert chat ID</label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              placeholder="-1001234567890"
              value={alertChatIdInput}
              onChange={(e) => setAlertChatIdInput(e.target.value)}
              className="max-w-[260px]"
              aria-invalid={alertChatIdInvalid || undefined}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={clearAlertChatId || (alertChatIdInput === "" && data.alert_chat_id == null)}
              onClick={handleClearChatId}
            >
              Clear
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Telegram group/channel ID where alerts will be sent. Negative values are valid for
            supergroups and channels.
          </p>
          {clearAlertChatId ? (
            <p className="text-xs text-amber-600 dark:text-amber-400">
              Chat ID will be cleared on save.
            </p>
          ) : null}
        </div>

        <div className="flex items-start justify-between gap-4 rounded-md border px-3 py-3">
          <div>
            <div className="text-sm font-medium">Daily report</div>
            <div className="text-xs text-muted-foreground">
              Send a daily summary of checks, status transitions and auctions.
            </div>
          </div>
          <Switch checked={dailyEnabled} onCheckedChange={setDailyEnabled} />
        </div>

        <div className="flex items-start justify-between gap-4 rounded-md border px-3 py-3">
          <div>
            <div className="text-sm font-medium">Key error alerts</div>
            <div className="text-xs text-muted-foreground">
              Aggregated alerts on provider key errors (auth/forbidden/rate limit). Throttled to
              once per 30 minutes.
            </div>
          </div>
          <Switch checked={keyAlertsEnabled} onCheckedChange={setKeyAlertsEnabled} />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Daily report hour (UTC)</label>
          <Select
            value={String(hour)}
            onValueChange={(value) => setHour(Number(value))}
            disabled={!dailyEnabled}
          >
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {HOUR_OPTIONS.map((h) => (
                <SelectItem key={h} value={String(h)}>
                  {String(h).padStart(2, "0")}:00
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between gap-3 pt-2 border-t">
          <span className="text-xs text-muted-foreground">
            Updated: {fmtDateTime(data.updated_at)}
          </span>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              disabled={!hasChanges || updateMutation.isPending}
            >
              Reset
            </Button>
            <Button type="button" onClick={handleSave} disabled={saveDisabled}>
              {updateMutation.isPending ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
