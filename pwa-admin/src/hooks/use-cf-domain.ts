import { useState, useEffect } from "react";
import { toast } from "sonner";
import { usePwaCreateStore } from "@/store/use-pwa-create-store";
import {
  createOwnDomain,
  getCloudflareAccounts,
  recheckDomain,
} from "@/api/domains";
import { toastError } from "@/lib/toast";
import type { CloudflareAccount } from "@/api/domains";

export function useCfDomain() {
  const { step1, setStep1 } = usePwaCreateStore();
  const [loading, setLoading] = useState(false);
  const [accounts, setAccounts] = useState<CloudflareAccount[]>([]);
  const [accountsLoading, setAccountsLoading] = useState(true);

  useEffect(() => {
    getCloudflareAccounts()
      .then(({ accounts }) =>
        setAccounts(accounts.filter((a) => a.status === "active")),
      )
      .catch(console.error)
      .finally(() => setAccountsLoading(false));
  }, []);

  async function submit() {
    const name = step1.cfDomainName.trim();
    if (!name) return;
    setLoading(true);
    try {
      const domain = await createOwnDomain({
        name,
        ...(step1.cfAccountId != null
          ? { cf_account_id: step1.cfAccountId }
          : {}),
      });
      const cfNsStatus =
        domain.status === "active"
          ? "active"
          : domain.status === "error"
            ? "error"
            : "pending_ns";
      toast.success("Домен подключён");
      setStep1({
        cfCreatedDomainId: domain.id,
        cfNsServers: domain.ns_servers,
        cfNsStatus,
      });
    } catch (e) {
      toastError(e, "Не удалось подключить домен");
    } finally {
      setLoading(false);
    }
  }

  async function recheck() {
    if (step1.cfCreatedDomainId == null) return;
    setLoading(true);
    try {
      const domain = await recheckDomain(step1.cfCreatedDomainId);
      const cfNsStatus =
        domain.status === "active"
          ? "active"
          : domain.status === "error"
            ? "error"
            : "pending_ns";
      setStep1({
        cfNsServers: domain.ns_servers,
        cfNsStatus,
      });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  function copy(text: string) {
    navigator.clipboard.writeText(text).catch(console.error);
  }

  function cancel() {
    setStep1({
      cfDomainName: "",
      cfAccountId: null,
      cfCreatedDomainId: null,
      cfNsServers: [],
      cfNsStatus: "pending_ns",
    });
  }

  return { accounts, accountsLoading, loading, submit, recheck, copy, cancel };
}
