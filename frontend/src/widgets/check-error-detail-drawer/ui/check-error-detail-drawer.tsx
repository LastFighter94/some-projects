import { Copy, ExternalLink, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";

import {
  CHECK_TYPE_LABEL,
  CheckTypeBadge,
  ERROR_TYPE_LABEL,
  ErrorTypeBadge,
  fmtSourceLabel,
  type CheckErrorDetailDto,
  type CheckType,
  type ErrorType,
} from "@/entities/check-error";
import { useCheckErrorByIdQuery, useResolveCheckErrorMutation } from "@/features/check-errors";
import { isSuperAdmin, useCurrentUser } from "@/entities/auth";
import { copyToClipboard } from "@/shared/lib/copy-to-clipboard";
import { fmtDateTime, fmtRelative } from "@/shared/lib/format/date";
import { domainDetailsNavState } from "@/shared/lib/domain-details-location";
import { Button } from "@/shared/ui/kit/button/button";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/shared/ui/kit/sheet";
import { Text } from "@/shared/ui/typography/text";
import { cn } from "@/shared/lib/utils";

function isCheckType(value: string): value is CheckType {
  return value in CHECK_TYPE_LABEL;
}

function isErrorType(value: string): value is ErrorType {
  return value in ERROR_TYPE_LABEL;
}

function cleanDomain(value: string | null | undefined): string {
  if (!value) return "—";
  return value.replace(/\.+$/, "") || "—";
}

type Props = {
  errorId: number | null;
  onClose: () => void;
};

export function CheckErrorDetailDrawer({ errorId, onClose }: Props) {
  const open = errorId != null;
  const query = useCheckErrorByIdQuery(errorId);
  const resolveMutation = useResolveCheckErrorMutation();
  const currentUser = useCurrentUser();
  const canResolve = isSuperAdmin(currentUser);

  const data = query.data;
  const isLoading = query.isPending && open;
  const isError = query.isError;

  const handleResolveToggle = () => {
    if (!data) return;
    resolveMutation.mutate({ id: data.id, isResolved: !data.is_resolved });
  };

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>
            {data && isErrorType(data.error_type) ? (
              <div className="flex items-center gap-2">
                <ErrorTypeBadge errorType={data.error_type} size="md" />
                <span className="text-base font-semibold">{ERROR_TYPE_LABEL[data.error_type]}</span>
              </div>
            ) : (
              <span>Check error</span>
            )}
          </SheetTitle>
          {data ? (
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              {isCheckType(data.check_type) ? (
                <CheckTypeBadge checkType={data.check_type} />
              ) : (
                <span>{data.check_type}</span>
              )}
              <span>·</span>
              <span className="font-medium text-foreground/80">{fmtSourceLabel(data.source)}</span>
              <span>·</span>
              <span title={fmtDateTime(data.created_at)} className="tabular-nums">
                {fmtRelative(data.created_at)}
              </span>
              {data.is_resolved ? (
                <span className="ml-1 inline-flex items-center rounded-md bg-emerald-50 px-1.5 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                  Resolved
                </span>
              ) : null}
            </div>
          ) : null}
        </SheetHeader>

        <SheetBody className="space-y-5">
          {isLoading ? (
            <div className="flex items-center justify-center py-10 text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
          ) : isError ? (
            <div className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-3 text-sm text-destructive">
              Failed to load error details.
            </div>
          ) : data ? (
            <DetailBody data={data} />
          ) : null}
        </SheetBody>

        <SheetFooter>
          <Button type="button" variant="outline" onClick={onClose}>
            Close
          </Button>
          {canResolve && data ? (
            <Button
              type="button"
              variant={data.is_resolved ? "outline" : "default"}
              disabled={resolveMutation.isPending}
              onClick={handleResolveToggle}
            >
              {resolveMutation.isPending
                ? "Saving…"
                : data.is_resolved
                  ? "Reopen"
                  : "Mark resolved"}
            </Button>
          ) : null}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

function MetaRow({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid grid-cols-[110px_1fr] gap-3 items-baseline", className)}>
      <Text size="xs" variant="muted" className="leading-tight uppercase tracking-[0.06em]">
        {label}
      </Text>
      <div className="text-sm text-foreground min-w-0">{children}</div>
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  return (
    <button
      type="button"
      onClick={() => void copyToClipboard(text)}
      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
      aria-label="Copy"
    >
      <Copy className="h-3.5 w-3.5" />
    </button>
  );
}

function DetailBody({ data }: { data: CheckErrorDetailDto }) {
  return (
    <>
      <section className="space-y-2">
        {data.domain_id != null ? (
          <MetaRow label="Domain">
            <Link
              to={`/search/${data.domain_id}`}
              state={domainDetailsNavState("dropcatch")}
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
            >
              {cleanDomain(data.domain_name)}
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </MetaRow>
        ) : (
          <MetaRow label="Domain">
            <span className="font-medium">{cleanDomain(data.domain_name)}</span>
          </MetaRow>
        )}

        {data.http_status != null ? (
          <MetaRow label="HTTP">
            <span className="tabular-nums font-medium">{data.http_status}</span>
          </MetaRow>
        ) : null}

        {data.error_code ? (
          <MetaRow label="Error code">
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{data.error_code}</code>
          </MetaRow>
        ) : null}
      </section>

      <section className="space-y-1.5">
        <Text size="xs" variant="muted" className="leading-tight uppercase tracking-[0.06em]">
          Message
        </Text>
        <p className="text-sm text-foreground leading-relaxed break-words">
          {data.error_message || "—"}
        </p>
      </section>

      {data.request_url ? (
        <section className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Text size="xs" variant="muted" className="leading-tight uppercase tracking-[0.06em]">
              Request URL
            </Text>
            <CopyButton text={data.request_url} />
          </div>
          <div className="rounded-md border bg-muted/40 px-3 py-2 overflow-x-auto scrollbar-thin">
            <code className="text-xs font-mono text-foreground/90 whitespace-nowrap">
              {data.request_url}
            </code>
          </div>
        </section>
      ) : null}

      {data.raw_error ? (
        <section className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Text size="xs" variant="muted" className="leading-tight uppercase tracking-[0.06em]">
              Raw error
            </Text>
            <CopyButton text={data.raw_error} />
          </div>
          <pre className="max-h-[260px] overflow-auto scrollbar-thin rounded-md border bg-muted/40 px-3 py-2 text-[11px] leading-snug font-mono text-foreground/85 whitespace-pre-wrap break-words">
            {data.raw_error}
          </pre>
        </section>
      ) : null}

      <section className="space-y-2">
        {data.proxy_id != null ? (
          <MetaRow label="Proxy ID">
            <span className="tabular-nums">{data.proxy_id}</span>
          </MetaRow>
        ) : null}
        {data.api_key_id != null ? (
          <MetaRow label="API key ID">
            <span className="tabular-nums">{data.api_key_id}</span>
          </MetaRow>
        ) : null}
        {data.job_id != null ? (
          <MetaRow label="Job ID">
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{String(data.job_id)}</code>
          </MetaRow>
        ) : null}
        <MetaRow label="Created">
          <span className="tabular-nums" title={fmtDateTime(data.created_at)}>
            {fmtDateTime(data.created_at)}{" "}
            <span className="text-muted-foreground">({fmtRelative(data.created_at)})</span>
          </span>
        </MetaRow>
        {data.resolved_at ? (
          <MetaRow label="Resolved">
            <span className="tabular-nums" title={fmtDateTime(data.resolved_at)}>
              {fmtDateTime(data.resolved_at)}{" "}
              <span className="text-muted-foreground">({fmtRelative(data.resolved_at)})</span>
            </span>
          </MetaRow>
        ) : null}
      </section>
    </>
  );
}
