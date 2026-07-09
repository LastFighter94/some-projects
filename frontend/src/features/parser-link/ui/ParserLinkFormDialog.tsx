import { useMemo, useState } from "react";

import type { ParserLinkFormValues } from "@/features/parser-link/model/types";
import { cn } from "@/shared/lib/utils";
import { Input } from "@/shared/ui/kit/input";
import { Label } from "@/shared/ui/kit/label";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/ui/kit/alert-dialog";

function normalizeUrl(raw: string) {
  const t = raw.trim();
  if (!t) return "";
  try {
    const withProto = /^https?:\/\//i.test(t) ? t : `https://${t}`;
    const u = new URL(withProto);
    return u.toString();
  } catch {
    return null;
  }
}

function parsePositiveInt(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n < 1) return null;
  return n;
}

const PERIOD_MIN = 1;
const PERIOD_MAX = 168;
const DEPTH_MIN = 1;
const DEPTH_MAX = 10;

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  initialUrl?: string;
  initialParseFrequency?: number;
  initialParseDepth?: number;
  onSave: (values: ParserLinkFormValues) => void | Promise<void>;
  isPending?: boolean;
};

export function ParserLinkFormDialog({
  open,
  onOpenChange,
  title,
  initialUrl = "",
  initialParseFrequency = 10,
  initialParseDepth = 4,
  onSave,
  isPending = false,
}: Props) {
  const [url, setUrl] = useState(initialUrl);
  const [parseFrequencyRaw, setParseFrequencyRaw] = useState(String(initialParseFrequency));
  const [parseDepthRaw, setParseDepthRaw] = useState(String(initialParseDepth));
  const [touched, setTouched] = useState(false);

  const normalized = useMemo(() => normalizeUrl(url), [url]);
  const parseFrequency = useMemo(() => parsePositiveInt(parseFrequencyRaw), [parseFrequencyRaw]);
  const parseDepth = useMemo(() => parsePositiveInt(parseDepthRaw), [parseDepthRaw]);

  const urlError =
    touched && url.trim() && normalized === null
      ? "Enter a valid URL"
      : touched && !url.trim()
        ? "Enter a link"
        : null;
  const freqError =
    touched && parseFrequency === null
      ? parseFrequencyRaw.trim()
        ? "Enter an integer"
        : "Enter parse frequency (hours)"
      : touched &&
          parseFrequency !== null &&
          (parseFrequency < PERIOD_MIN || parseFrequency > PERIOD_MAX)
        ? `From ${PERIOD_MIN} to ${PERIOD_MAX} hours`
        : null;
  const depthError =
    touched && parseDepth === null
      ? parseDepthRaw.trim()
        ? "Enter an integer"
        : "Enter parsing depth"
      : touched && parseDepth !== null && (parseDepth < DEPTH_MIN || parseDepth > DEPTH_MAX)
        ? `From ${DEPTH_MIN} to ${DEPTH_MAX}`
        : null;

  const freqInRange =
    parseFrequency !== null && parseFrequency >= PERIOD_MIN && parseFrequency <= PERIOD_MAX;
  const depthInRange = parseDepth !== null && parseDepth >= DEPTH_MIN && parseDepth <= DEPTH_MAX;

  const canSubmit =
    Boolean(normalized) && freqInRange && depthInRange && !urlError && !freqError && !depthError;

  const handleSave = async () => {
    setTouched(true);
    if (!normalized || !freqInRange || !depthInRange) return;
    if (parseFrequency === null || parseDepth === null) return;
    try {
      await Promise.resolve(
        onSave({
          url: normalized,
          parseFrequency,
          parseDepth,
        }),
      );
      onOpenChange(false);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
        </AlertDialogHeader>

        <div className="flex flex-col gap-4 py-1">
          <div className="flex flex-col gap-2">
            <Label htmlFor="parser-link-url">Link</Label>
            <Input
              id="parser-link-url"
              value={url}
              placeholder="Link"
              disabled={isPending}
              onChange={(e) => setUrl(e.target.value)}
              onBlur={() => setTouched(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  void handleSave();
                }
              }}
            />
            {urlError ? <p className="text-destructive text-sm">{urlError}</p> : null}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="parser-link-frequency">Parse frequency</Label>
            <Input
              id="parser-link-frequency"
              inputMode="numeric"
              value={parseFrequencyRaw}
              placeholder="24"
              disabled={isPending}
              onChange={(e) => setParseFrequencyRaw(e.target.value)}
              onBlur={() => setTouched(true)}
            />
            {freqError ? <p className="text-destructive text-sm">{freqError}</p> : null}
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="parser-link-depth">Parsing depth</Label>
            <Input
              id="parser-link-depth"
              inputMode="numeric"
              value={parseDepthRaw}
              placeholder="4"
              disabled={isPending}
              onChange={(e) => setParseDepthRaw(e.target.value)}
              onBlur={() => setTouched(true)}
            />
            {depthError ? <p className="text-destructive text-sm">{depthError}</p> : null}
          </div>
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            variant="default"
            className={cn(!canSubmit && !isPending && "pointer-events-none opacity-60")}
            disabled={!canSubmit || isPending}
            onClick={(e) => {
              e.preventDefault();
              void handleSave();
            }}
          >
            {isPending ? "Saving..." : "Save"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
