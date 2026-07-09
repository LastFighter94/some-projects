import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/kit/button";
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
  AlertDialogTrigger,
} from "@/shared/ui/kit/alert-dialog";
import type { ProxyProtocol } from "@/entities/proxy/model/types";
import { useCreateProxyMutation } from "../model/mutations";

type FormState = {
  protocol: ProxyProtocol;
  host: string;
  port: string;
  username: string;
  password: string;
};

const DEFAULT_FORM: FormState = {
  protocol: "https",
  host: "",
  port: "",
  username: "",
  password: "",
};

function parsePort(raw: string) {
  const n = Number(raw);
  if (!Number.isFinite(n)) return null;
  const port = Math.trunc(n);
  if (port < 1 || port > 65535) return null;
  return port;
}

export function AddProxyDialog() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(DEFAULT_FORM);
  const [touched, setTouched] = useState(false);

  const mutation = useCreateProxyMutation();

  const port = useMemo(() => parsePort(form.port.trim()), [form.port]);
  const host = form.host.trim();

  const errors = useMemo(() => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!host) next.host = "Enter host or IP";
    if (!form.port.trim()) next.port = "Enter port";
    else if (port == null) next.port = "Port must be a number from 1 to 65535";
    return next;
  }, [host, form.port, port]);

  const canSubmit = Object.keys(errors).length === 0 && !mutation.isPending;

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) {
          setForm(DEFAULT_FORM);
          setTouched(false);
        }
      }}
    >
      <AlertDialogTrigger asChild>
        <Button variant="secondary" size="default">
          <Plus /> Add proxy
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent className="p-4 sm:max-w-sm">
        <AlertDialogHeader className="place-items-start text-left">
          <AlertDialogTitle>Add proxy</AlertDialogTitle>
        </AlertDialogHeader>

        <div className="grid gap-4">
          <div className="grid gap-2">
            <div className="text-sm font-medium">Protocol</div>

            <div className="rounded-md border bg-card px-3 py-2">
              <div className="grid gap-2">
                {(["https", "socks5"] as const).map((p) => (
                  <label key={p} className="flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="radio"
                      name="protocol"
                      value={p}
                      checked={form.protocol === p}
                      onChange={() => setForm((s) => ({ ...s, protocol: p }))}
                    />
                    {p}
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="proxy-host">Host</Label>
            <Input
              id="proxy-host"
              placeholder="IP"
              value={form.host}
              aria-invalid={touched && Boolean(errors.host)}
              onChange={(e) => setForm((s) => ({ ...s, host: e.target.value }))}
              onBlur={() => setTouched(true)}
            />
            {touched && errors.host ? (
              <div className="text-sm text-destructive">{errors.host}</div>
            ) : null}
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="proxy-port">Port</Label>
            <Input
              id="proxy-port"
              placeholder="Port"
              inputMode="numeric"
              value={form.port}
              aria-invalid={touched && Boolean(errors.port)}
              onChange={(e) => setForm((s) => ({ ...s, port: e.target.value }))}
              onBlur={() => setTouched(true)}
            />
            {touched && errors.port ? (
              <div className="text-sm text-destructive">{errors.port}</div>
            ) : null}
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="proxy-username">*Username</Label>
            <Input
              id="proxy-username"
              placeholder="Username"
              value={form.username}
              onChange={(e) => setForm((s) => ({ ...s, username: e.target.value }))}
            />
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="proxy-password">*Password</Label>
            <Input
              id="proxy-password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))}
            />
          </div>
        </div>

        <AlertDialogFooter className="mt-2">
          <AlertDialogCancel variant="secondary" disabled={mutation.isPending}>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            variant="default"
            className={cn(!canSubmit && "pointer-events-none opacity-60")}
            disabled={!canSubmit}
            onClick={async (e) => {
              e.preventDefault();
              setTouched(true);
              if (!canSubmit || port == null) return;

              await mutation.mutateAsync({
                protocol: form.protocol,
                host,
                port,
                username: form.username.trim() || undefined,
                password: form.password.trim() || undefined,
              });

              setOpen(false);
            }}
          >
            {mutation.isPending ? "Adding…" : "Add"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
