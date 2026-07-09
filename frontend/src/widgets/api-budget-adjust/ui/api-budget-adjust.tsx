import { useMemo, useState } from "react";
import { Card, CardContent } from "@/shared/ui/kit/card";
import { Button } from "@/shared/ui/kit/button";
import { Input } from "@/shared/ui/kit/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/kit/select";
import { KNOWN_FILTER_NAMES } from "@/entities/api-usage";
import { useAdjustApiBudgetMutation } from "@/features/api-usage-admin/model/mutations";

function filterTitle(name: string): string {
  return name
    .split("_")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}

export function ApiBudgetAdjust() {
  const [filterName, setFilterName] = useState<string>(KNOWN_FILTER_NAMES[0]);
  const [deltaInput, setDeltaInput] = useState<string>("");

  const mutation = useAdjustApiBudgetMutation();

  const deltaParsed = useMemo(() => {
    if (deltaInput.trim() === "") return null;
    const n = Number(deltaInput);
    if (!Number.isFinite(n) || !Number.isInteger(n) || n === 0) return null;
    return n;
  }, [deltaInput]);

  const invalid = deltaInput.trim() !== "" && deltaParsed === null;
  const canSubmit = deltaParsed !== null && !mutation.isPending;

  const handleSubmit = () => {
    if (!canSubmit || deltaParsed === null) return;
    mutation.mutate(
      { filter_name: filterName, delta: deltaParsed },
      {
        onSuccess: () => setDeltaInput(""),
      },
    );
  };

  const previewText =
    deltaParsed === null
      ? null
      : deltaParsed < 0
        ? `Frees up ${formatAbs(deltaParsed)} calls of today's budget.`
        : `Consumes ${formatAbs(deltaParsed)} more calls of today's budget.`;

  return (
    <Card className="rounded-md overflow-hidden pt-0 gap-0">
      <div className="h-[45px] px-4 flex items-center bg-muted/40 border-b">
        <h2 className="text-base font-semibold leading-none">Manual usage adjustment</h2>
      </div>

      <CardContent className="px-4 py-4 flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_180px_auto] gap-3 items-end">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Filter</label>
            <Select value={filterName} onValueChange={setFilterName}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {KNOWN_FILTER_NAMES.map((f) => (
                  <SelectItem key={f} value={f}>
                    {filterTitle(f)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Usage delta (calls)</label>
            <Input
              type="number"
              step={1}
              placeholder="-2000"
              value={deltaInput}
              onChange={(e) => setDeltaInput(e.target.value)}
              aria-invalid={invalid || undefined}
            />
          </div>

          <Button type="button" onClick={handleSubmit} disabled={!canSubmit}>
            {mutation.isPending ? "Saving..." : "Apply"}
          </Button>
        </div>

        {previewText ? (
          <p
            className={
              deltaParsed !== null && deltaParsed < 0
                ? "text-xs text-emerald-600 dark:text-emerald-400"
                : "text-xs text-amber-600 dark:text-amber-400"
            }
          >
            {previewText}
          </p>
        ) : null}

        <div className="text-xs text-muted-foreground space-y-1">
          <p>
            The value is added to today&apos;s <strong>recorded usage</strong> counter — not to the
            daily limit directly.
          </p>
          <ul className="list-disc pl-4 space-y-0.5">
            <li>
              <strong>Negative</strong> delta (e.g.{" "}
              <code className="px-1 rounded bg-muted">-2000</code>) subtracts from already-spent
              calls and <strong>frees up</strong> budget.
            </li>
            <li>
              <strong>Positive</strong> delta (e.g.{" "}
              <code className="px-1 rounded bg-muted">+500</code>) adds to already-spent calls and{" "}
              <strong>consumes</strong> more budget.
            </li>
          </ul>
          <p>
            The limit is shared across all providers of the filter (e.g. whoxy + whoisxmlapi for{" "}
            <code className="px-1 rounded bg-muted text-foreground/80">whois_monitoring</code>).
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function formatAbs(n: number): string {
  return new Intl.NumberFormat("en-US").format(Math.abs(n));
}
